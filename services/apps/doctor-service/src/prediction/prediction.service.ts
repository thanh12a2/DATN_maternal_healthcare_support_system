import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PretermModelClient } from '@platform';

@Injectable()
export class PredictionService extends PretermModelClient {
  constructor(config: ConfigService) {
    super(config);
  }
}
