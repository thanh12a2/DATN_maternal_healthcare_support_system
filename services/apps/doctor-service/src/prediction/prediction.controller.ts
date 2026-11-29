import { Body, Controller, Get, Header, HttpCode, Post } from '@nestjs/common';
import { IsObject, IsString, Matches } from 'class-validator';
import { Roles } from '../auth/roles.decorator';
import { PredictionService } from './prediction.service';

export class PretermPredictionDto {
  @IsString()
  @Matches(/^[a-f0-9]{64}$/)
  modelSha256!: string;

  @IsObject()
  features!: Record<string, number | null>;
}

@Controller('doctors/me/preterm-prediction')
@Roles('DOCTOR')
export class PredictionController {
  constructor(private readonly service: PredictionService) {}

  @Get('model')
  @Header('Cache-Control', 'no-store')
  model() {
    return this.service.model();
  }

  @Post('predict')
  @HttpCode(200)
  @Header('Cache-Control', 'no-store')
  predict(@Body() body: PretermPredictionDto) {
    return this.service.predict(body);
  }
}
