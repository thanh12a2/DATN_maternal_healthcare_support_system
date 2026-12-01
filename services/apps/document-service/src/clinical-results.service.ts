import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  ClinicalDoctorAccess,
  GrpcClientFactory,
  type PublicAuthContext,
} from '@platform';
import { createHash, randomUUID } from 'node:crypto';
import { DocumentPrismaService } from './database/prisma.service';

const PURPOSE = 'CLINICAL_RESULT_FILE';
const MAX_BYTES = 5 * 1024 * 1024;
const UUID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

@Injectable()
export class ClinicalResultsService {
  constructor(
    private readonly db: DocumentPrismaService,
    private readonly config: ConfigService,
    private readonly grpc: GrpcClientFactory,
    private readonly clinicalAccess: ClinicalDoctorAccess,
  ) {}

  async filesForEmail(encounterId: string, patientId: string, cutoff: Date) {
    if (
      !UUID.test(encounterId) ||
      !UUID.test(patientId) ||
      !Number.isFinite(cutoff.getTime())
    )
      throw new BadRequestException('INVALID_CLINICAL_EMAIL_REQUEST');
    const docs = await this.db.document.findMany({
      where: {
        ownerType: 'ENCOUNTER',
        ownerId: encounterId,
        patientId,
        purpose: PURPOSE,
        status: 'UPLOADED',
        createdAt: { lte: cutoff },
      },
      include: {
        versions: {
          where: { uploadedAt: { lte: cutoff } },
          orderBy: { version: 'desc' },
          take: 1,
        },
      },
      orderBy: { createdAt: 'asc' },
    });
    let total = 0;
    const files = docs.map((doc) => {
      const file = doc.versions[0];
      if (
        !file?.content ||
        !['application/pdf', 'image/png', 'image/jpeg'].includes(file.mediaType)
      )
        throw new ServiceUnavailableException('CLINICAL_FILE_NOT_AVAILABLE');
      const content = Buffer.from(file.content);
      if (
        content.length !== Number(file.sizeBytes) ||
        createHash('sha256').update(content).digest('hex') !== file.sha256
      )
        throw new ServiceUnavailableException('CLINICAL_FILE_INTEGRITY_ERROR');
      total += content.length;
      if (total > 10 * 1024 * 1024)
        throw new ServiceUnavailableException('CLINICAL_FILES_TOO_LARGE');
      return { fileName: file.fileName, mediaType: file.mediaType, content };
    });
    return { files };
  }

  private async authorize(
    encounterId: string,
    auth: PublicAuthContext,
    write = false,
  ) {
    if (!UUID.test(encounterId))
      throw new BadRequestException('INVALID_ENCOUNTER_ID');
    if (auth.role === 'PATIENT') {
      if (write) throw new ForbiddenException('DOCTOR_REQUIRED');
      const patientId = await this.clinicalAccess.assertPatient(auth);
      const encounter = await this.clinicalAccess.encounterSummary(encounterId);
      if (encounter.patientId !== patientId)
        throw new ForbiddenException('PATIENT_MISMATCH');
      return encounter;
    }
    if (auth.role !== 'DOCTOR') throw new ForbiddenException('DOCTOR_REQUIRED');
    try {
      const context = {
        requestId: randomUUID(),
        correlationId: randomUUID(),
        actorAccountId: auth.userId,
        actorRole: auth.role,
      };
      const doctor = this.grpc.client({
        key: 'clinical-file-doctor',
        target:
          this.config.get<string>('DOCTOR_GRPC_TARGET') ??
          'doctor-service:6005',
        proto: 'doctor/v1/doctor_internal.proto',
        package: 'maternal.doctor.v1',
        service: 'DoctorInternalService',
      });
      const resolved = await this.grpc.unary<any, any>(
        doctor,
        'resolveDoctorByAccount',
        { context, accountId: auth.userId },
        this.grpc.metadata('doctor-service', ['doctor:internal:read'], context),
      );
      if (!resolved.found || !resolved.doctorId)
        throw new ForbiddenException('DOCTOR_PROFILE_NOT_FOUND');
      const medical = this.grpc.client({
        key: 'clinical-file-medical',
        target:
          this.config.get<string>('MEDICAL_RECORD_GRPC_TARGET') ??
          'medical-record-service:6011',
        proto: 'medical_record/v1/medical_record_internal.proto',
        package: 'maternal.medical_record.v1',
        service: 'MedicalRecordInternalService',
      });
      const access = await this.grpc.unary<any, any>(
        medical,
        'validateEncounterAccess',
        {
          context,
          encounterId,
          doctorId: resolved.doctorId,
          requestedAction: write ? 'WRITE' : 'READ',
          purpose: PURPOSE,
        },
        this.grpc.metadata(
          'medical-record-service',
          ['medical:access:validate'],
          context,
        ),
      );
      if (!access.allowed) throw new ForbiddenException('NOT_ASSIGNED');
      if (write && access.encounter?.state) {
        const s = String(access.encounter.state).replace(
          /^ENCOUNTER_STATE_/,
          '',
        );
        if (s === 'FINALIZED') {
          throw new ForbiddenException('ENCOUNTER_FINALIZED');
        }
      }
      return access.encounter || { patientId: encounterId };
    } catch (error) {
      console.error('[clinical-results authorize error]:', error);
      if (error instanceof ForbiddenException) throw error;
      throw new ServiceUnavailableException('CLINICAL_ACCESS_UNAVAILABLE');
    }
  }

  async list(encounterId: string, auth: PublicAuthContext) {
    await this.authorize(encounterId, auth);
    const rows = await this.db.document.findMany({
      where: {
        ownerType: 'ENCOUNTER',
        ownerId: encounterId,
        purpose: PURPOSE,
        status: 'UPLOADED',
      },
      include: {
        versions: {
          select: { fileName: true, mediaType: true, sizeBytes: true },
          orderBy: { version: 'desc' },
          take: 1,
        },
      },
      orderBy: { createdAt: 'desc' },
    });
    return {
      data: rows.map((row) => ({
        id: row.id,
        createdAt: row.createdAt,
        fileName: row.versions[0]?.fileName,
        mediaType: row.versions[0]?.mediaType,
        sizeBytes: Number(row.versions[0]?.sizeBytes ?? 0),
      })),
    };
  }

  async upload(encounterId: string, body: any, auth: PublicAuthContext) {
    const encounter = await this.authorize(encounterId, auth, true);
    const rawB64 =
      typeof body?.contentBase64 === 'string' ? body.contentBase64.trim() : '';
    if (!rawB64 || rawB64.length > Math.ceil(MAX_BYTES / 3) * 4 + 100)
      throw new BadRequestException('INVALID_FILE');
    const bytes = Buffer.from(rawB64, 'base64');
    if (!bytes.length || bytes.length > MAX_BYTES)
      throw new BadRequestException('INVALID_FILE_SIZE');
    const fileName =
      typeof body.fileName === 'string'
        ? body.fileName
            .replace(/[\\/\x00-\x1f\x7f]/g, '_')
            .trim()
            .slice(0, 200)
        : '';
    if (!fileName) throw new BadRequestException('FILE_NAME_REQUIRED');
    const lowerName = fileName.toLowerCase();
    const isDocx =
      bytes.subarray(0, 4).equals(Buffer.from('504b0304', 'hex')) &&
      lowerName.endsWith('.docx');
    const isDoc =
      bytes.subarray(0, 8).equals(Buffer.from('d0cf11e0a1b11ae1', 'hex')) &&
      lowerName.endsWith('.doc');

    const detectedType =
      bytes.subarray(0, 5).toString() === '%PDF-'
        ? 'application/pdf'
        : bytes.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'))
          ? 'image/png'
          : bytes.subarray(0, 3).equals(Buffer.from('ffd8ff', 'hex'))
            ? 'image/jpeg'
            : isDocx
              ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
              : isDoc
                ? 'application/msword'
                : null;

    let normType =
      body?.mediaType === 'image/jpg' ? 'image/jpeg' : body?.mediaType;
    if (
      isDocx &&
      normType &&
      (normType.includes('word') ||
        normType.includes('officedocument') ||
        normType.includes('zip') ||
        normType === 'application/octet-stream')
    ) {
      normType =
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    }
    if (
      isDoc &&
      normType &&
      (normType.includes('msword') || normType === 'application/octet-stream')
    ) {
      normType = 'application/msword';
    }

    if (!detectedType || (normType && normType !== detectedType))
      throw new BadRequestException('UNSUPPORTED_FILE_TYPE');
    const type = detectedType;
    const id = randomUUID();
    const medical = this.grpc.client({
      key: 'clinical-file-medical',
      target:
        this.config.get<string>('MEDICAL_RECORD_GRPC_TARGET') ??
        'medical-record-service:6011',
      proto: 'medical_record/v1/medical_record_internal.proto',
      package: 'maternal.medical_record.v1',
      service: 'MedicalRecordInternalService',
    });
    const metadata = this.grpc.metadata('medical-record-service', [
      'medical:clinical-file:write',
    ]);
    let token: string;
    try {
      const reservation = await this.grpc.unary<any, { token: string }>(
        medical,
        'beginClinicalFileUpload',
        { encounterId, patientId: encounter.patientId },
        metadata,
      );
      if (!UUID.test(reservation.token ?? ''))
        throw new Error('INVALID_UPLOAD_RESERVATION');
      token = reservation.token;
    } catch {
      throw new ServiceUnavailableException('CLINICAL_FILE_UPLOAD_UNAVAILABLE');
    }
    try {
      await this.db.document.create({
        data: {
          id,
          ownerType: 'ENCOUNTER',
          ownerId: encounterId,
          patientId: encounter.patientId,
          purpose: PURPOSE,
          status: 'UPLOADED',
          createdByAccountId: auth.userId,
          versions: {
            create: {
              version: 1,
              storageKey: `clinical-results/${id}/1`,
              fileName,
              mediaType: type,
              sizeBytes: bytes.length,
              sha256: createHash('sha256').update(bytes).digest('hex'),
              content: bytes,
              scanStatus: 'PENDING',
              uploadedAt: new Date(),
            },
          },
        },
      });
    } finally {
      await this.grpc
        .unary(medical, 'endClinicalFileUpload', { token }, metadata)
        .catch(() => undefined);
    }
    return { data: { id, fileName, mediaType: type, sizeBytes: bytes.length } };
  }

  async delete(encounterId: string, id: string, auth: PublicAuthContext) {
    await this.authorize(encounterId, auth, true);
    if (!UUID.test(id)) throw new NotFoundException('FILE_NOT_FOUND');
    await this.db.document.deleteMany({
      where: {
        id,
        ownerType: 'ENCOUNTER',
        ownerId: encounterId,
        purpose: PURPOSE,
      },
    });
    return { data: { id, deleted: true } };
  }

  async content(encounterId: string, id: string, auth: PublicAuthContext) {
    await this.authorize(encounterId, auth);
    if (!UUID.test(id)) throw new NotFoundException('FILE_NOT_FOUND');
    const doc = await this.db.document.findFirst({
      where: {
        id,
        ownerType: 'ENCOUNTER',
        ownerId: encounterId,
        purpose: PURPOSE,
        status: 'UPLOADED',
      },
      include: { versions: { orderBy: { version: 'desc' }, take: 1 } },
    });
    const version = doc?.versions[0];
    if (!version?.content) throw new NotFoundException('FILE_NOT_FOUND');
    return {
      content: Buffer.from(version.content),
      mediaType: version.mediaType,
      fileName: version.fileName,
    };
  }
}
