import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrescriptionPrismaService } from './database/prisma.service';

export function dailyMedicationCount(frequency: string): number | null {
  const text = frequency.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim();
  const match = text.match(/^(\d+)\s*lan\s*(?:\/\s*ngay|(?:moi\s*)?ngay)(?=$|[\s,;.])/);
  if (match) return Number(match[1]);
  return null;
}

const dateOnly = (value: unknown) => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new BadRequestException('Ngày dùng thuốc không hợp lệ.');
  const date = new Date(`${value}T00:00:00.000Z`);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) throw new BadRequestException('Ngày dùng thuốc không hợp lệ.');
  return date;
};

@Injectable()
export class PatientMedicationScheduleService {
  constructor(private readonly db: PrescriptionPrismaService) {}

  async list(patientId: string) {
    const replacements = await this.db.prescription.findMany({ where: { patientId, status: { in: ['ISSUED', 'CANCELLED'] }, supersedesPrescriptionId: { not: null } }, select: { supersedesPrescriptionId: true } });
    const replacedIds = replacements.flatMap(row => row.supersedesPrescriptionId ? [row.supersedesPrescriptionId] : []);
    const rows = await this.db.patientMedicationSchedule.findMany({
      where: { patientId, prescriptionItem: { prescription: { patientId, status: 'ISSUED', id: { notIn: replacedIds } } } },
      orderBy: [{ startDate: 'desc' }, { id: 'asc' }],
    });
    return { data: rows.map(row => this.view(row)) };
  }

  async save(patientId: string, itemId: string, body: any) {
    if (!Number.isInteger(body?.expectedVersion) || body.expectedVersion < 0) throw new BadRequestException('Cần phiên bản lịch dùng thuốc.');
    if (!Array.isArray(body.times) || !body.times.length || body.times.length > 12 || body.times.some((time: unknown) => typeof time !== 'string' || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) || new Set(body.times).size !== body.times.length) {
      throw new BadRequestException('Chọn từ 1 đến 12 giờ hợp lệ, không trùng nhau.');
    }
    const startDate = dateOnly(body.startDate);
    try {
      const row = await this.db.$transaction(async tx => {
        const item = await tx.prescriptionItem.findFirst({ where: { id: itemId, prescription: { patientId, status: 'ISSUED' } }, include: { prescription: true } });
        if (!item) throw new NotFoundException('Không tìm thấy thuốc trong đơn đã phát hành của bạn.');
        const replacement = await tx.prescription.findFirst({ where: { patientId, status: { in: ['ISSUED', 'CANCELLED'] }, supersedesPrescriptionId: item.prescriptionId }, select: { id: true } });
        if (replacement) throw new ConflictException('Đơn thuốc này đã được thay thế. Vui lòng tải lại đơn thuốc.');
        const dailyCount = dailyMedicationCount(item.frequency);
        if (dailyCount !== null && body.times.length !== dailyCount) throw new BadRequestException(`Đơn thuốc ghi ${dailyCount} lần/ngày. Vui lòng chọn đúng ${dailyCount} giờ.`);
        const issueDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit' }).format(item.prescription.issuedAt ?? item.prescription.createdAt);
        if (body.startDate < issueDate) throw new BadRequestException('Ngày bắt đầu không được trước ngày phát hành đơn.');
        let endDate: Date;
        if (item.durationDays && item.durationDays > 0) {
          endDate = new Date(startDate);
          endDate.setUTCDate(endDate.getUTCDate() + item.durationDays - 1);
        } else {
          if (!body.endDate) throw new BadRequestException('Đơn chưa ghi số ngày dùng. Hãy nhập ngày kết thúc theo hướng dẫn của bác sĩ.');
          endDate = dateOnly(body.endDate);
        }
        if (endDate < startDate) throw new BadRequestException('Ngày kết thúc phải từ ngày bắt đầu trở đi.');
        const existing = await tx.patientMedicationSchedule.findUnique({ where: { prescriptionItemId: itemId } });
        if ((existing?.version ?? 0) !== body.expectedVersion) throw new ConflictException('Lịch đã thay đổi. Vui lòng tải lại và thử lại.');
        const data = { startDate, endDate, times: [...body.times].sort() as string[] };
        if (!existing) return tx.patientMedicationSchedule.create({ data: { ...data, patientId, prescriptionItemId: itemId } });
        const changed = await tx.patientMedicationSchedule.updateMany({ where: { id: existing.id, patientId, version: body.expectedVersion }, data: { ...data, version: { increment: 1 } } });
        if (!changed.count) throw new ConflictException('Lịch đã thay đổi. Vui lòng tải lại và thử lại.');
        return tx.patientMedicationSchedule.findUniqueOrThrow({ where: { id: existing.id } });
      });
      return { data: this.view(row) };
    } catch (error) {
      if ((error as { code?: string })?.code === 'P2002') throw new ConflictException('Lịch đã được tạo. Vui lòng tải lại.');
      throw error;
    }
  }

  async remove(patientId: string, itemId: string, version: string | undefined) {
    if (!version || !/^\d+$/.test(version) || Number(version) < 1) throw new BadRequestException('Cần phiên bản lịch dùng thuốc.');
    const result = await this.db.patientMedicationSchedule.deleteMany({ where: { patientId, prescriptionItemId: itemId, version: Number(version) } });
    if (!result.count) throw new ConflictException('Lịch không tồn tại hoặc đã thay đổi. Vui lòng tải lại.');
  }

  private view(row: { id: string; prescriptionItemId: string; startDate: Date; endDate: Date; times: string[]; version: number }) {
    return { id: row.id, prescriptionItemId: row.prescriptionItemId, startDate: row.startDate.toISOString().slice(0, 10), endDate: row.endDate.toISOString().slice(0, 10), times: row.times, version: row.version, timezone: 'Asia/Ho_Chi_Minh' };
  }
}
