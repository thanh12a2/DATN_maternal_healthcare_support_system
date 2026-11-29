import {
  Body,
  Controller,
  Delete,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Put,
  UseGuards,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { CurrentAuth, PublicJwtGuard, type PublicAuthContext } from '@platform';
import { MobilePushService } from './mobile-push.service';

@Controller('notifications/devices')
@UseGuards(PublicJwtGuard)
export class MobilePushController {
  constructor(private readonly push: MobilePushService) {}

  @Put(':installationId')
  register(
    @CurrentAuth() auth: PublicAuthContext,
    @Param('installationId', ParseUUIDPipe) installationId: string,
    @Body() body: unknown,
  ) {
    if (auth.role !== 'PATIENT') throw new ForbiddenException('PATIENT_ONLY');
    if (!body || typeof body !== 'object' || Array.isArray(body))
      throw new BadRequestException('INVALID_DEVICE');
    const dto = body as Record<string, unknown>;
    if (
      Object.keys(dto).some((key) => !['token', 'platform'].includes(key)) ||
      typeof dto.token !== 'string' ||
      dto.token.length < 20 ||
      dto.token.length > 4096 ||
      /\s/.test(dto.token) ||
      !['android', 'ios'].includes(String(dto.platform))
    )
      throw new BadRequestException('INVALID_DEVICE');
    return this.push.register(
      auth.userId,
      installationId,
      dto.token,
      String(dto.platform),
    );
  }

  @Delete(':installationId')
  @HttpCode(204)
  async remove(
    @CurrentAuth() auth: PublicAuthContext,
    @Param('installationId', ParseUUIDPipe) installationId: string,
  ) {
    await this.push.remove(auth.userId, installationId);
  }
}
