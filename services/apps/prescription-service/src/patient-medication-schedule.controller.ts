import { Body, Controller, Delete, Get, Headers, HttpCode, Param, ParseUUIDPipe, Put, UseGuards } from '@nestjs/common';
import { ClinicalDoctorAccess, CurrentAuth, PublicJwtGuard, type PublicAuthContext } from '@platform';
import { PatientMedicationScheduleService } from './patient-medication-schedule.service';

@Controller('medication-schedules/me')
@UseGuards(PublicJwtGuard)
export class PatientMedicationScheduleController {
  constructor(private readonly schedules: PatientMedicationScheduleService, private readonly access: ClinicalDoctorAccess) {}

  @Get()
  async list(@CurrentAuth() auth: PublicAuthContext) {
    return this.schedules.list(await this.access.assertPatient(auth));
  }

  @Put(':itemId')
  async save(@CurrentAuth() auth: PublicAuthContext, @Param('itemId', ParseUUIDPipe) itemId: string, @Body() body: unknown) {
    return this.schedules.save(await this.access.assertPatient(auth), itemId, body);
  }

  @Delete(':itemId')
  @HttpCode(204)
  async remove(@CurrentAuth() auth: PublicAuthContext, @Param('itemId', ParseUUIDPipe) itemId: string, @Headers('if-match') version?: string) {
    await this.schedules.remove(await this.access.assertPatient(auth), itemId, version);
  }
}
