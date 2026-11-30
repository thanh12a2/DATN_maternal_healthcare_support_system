import { Module } from '@nestjs/common';
import { MedicalController } from './medical.controller';
import { MedicalGrpcController } from './medical-grpc.controller';
import { MedicalDomainService } from './medical.service';
import { DoctorIdentityGateway } from './doctor-identity.gateway';
import { AppointmentSyncService } from './appointment-sync.service';
import { ClinicalEmailOutboxService } from './clinical-email-outbox.service';
import { PretermModelClient } from '@platform';
import { EncounterPretermController } from './encounter-preterm.controller';
import { EncounterPretermService } from './encounter-preterm.service';
import { EncounterPretermGateway } from './encounter-preterm.gateway';
@Module({
  controllers: [MedicalController, MedicalGrpcController, EncounterPretermController],
  providers: [
    MedicalDomainService,
    DoctorIdentityGateway,
    AppointmentSyncService,
    ClinicalEmailOutboxService,
    PretermModelClient,
    EncounterPretermService,
    EncounterPretermGateway,
  ],
  exports: [MedicalDomainService],
})
export class MedicalModule {}
