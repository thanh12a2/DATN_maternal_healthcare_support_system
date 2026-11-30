import {
  Body,
  Controller,
  Get,
  Header,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CurrentAuth, PublicJwtGuard, type PublicAuthContext } from '@platform';
import { EncounterPretermService } from './encounter-preterm.service';

@Controller('encounters/:id/preterm-assessment')
@UseGuards(PublicJwtGuard)
export class EncounterPretermController {
  constructor(private readonly service: EncounterPretermService) {}
  @Get()
  @Header('Cache-Control', 'no-store')
  get(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentAuth() auth: PublicAuthContext,
  ) {
    return this.service.context(id, auth);
  }
  @Post()
  @HttpCode(200)
  @Header('Cache-Control', 'no-store')
  predict(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentAuth() auth: PublicAuthContext,
    @Body() body: unknown,
  ) {
    return this.service.predict(id, auth, body);
  }
}
