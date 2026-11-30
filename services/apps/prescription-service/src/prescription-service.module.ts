import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import {
  ClinicalDoctorAccess,
  PlatformModule,
  RabbitMqModule,
} from '@platform';
import { MedicationCatalogController } from './medications/medication-catalog.controller';
import { MedicationCatalogService } from './medications/medication-catalog.service';
import { PrescriptionController } from './prescription.controller';
import { PrescriptionService } from './prescription.service';
import { PrescriptionDatabaseModule } from './database/database.module';
import { PatientMedicationScheduleController } from './patient-medication-schedule.controller';
import { PatientMedicationScheduleService } from './patient-medication-schedule.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PlatformModule,
    RabbitMqModule,
    PrescriptionDatabaseModule,
  ],
  controllers: [MedicationCatalogController, PatientMedicationScheduleController, PrescriptionController],
  providers: [
    PrescriptionService,
    MedicationCatalogService,
    ClinicalDoctorAccess,
    PatientMedicationScheduleService,
  ],
})
export class PrescriptionServiceModule {}
