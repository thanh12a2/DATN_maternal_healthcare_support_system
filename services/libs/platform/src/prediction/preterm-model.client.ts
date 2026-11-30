import {
  HttpException,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PretermModelClient {
  constructor(private readonly config: ConfigService) {}

  async model() {
    return this.call('/model');
  }

  async predict(body: {
    modelSha256: string;
    features: Record<string, number | null>;
  }) {
    return this.call('/predict', body);
  }

  private async call(path: string, body?: unknown) {
    const token = this.config.get<string>('PREDICTION_INTERNAL_TOKEN');
    if (!token) {
      throw new ServiceUnavailableException('Chưa cấu hình dịch vụ dự đoán.');
    }
    const base = this.config.get<string>(
      'PREDICTION_WORKER_URL',
      'http://127.0.0.1:5019',
    );
    let response: Response;
    try {
      response = await fetch(`${base.replace(/\/$/, '')}${path}`, {
        method: body ? 'POST' : 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-Prediction-Token': token,
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: AbortSignal.timeout(15_000),
      });
    } catch {
      throw new ServiceUnavailableException(
        'Không thể kết nối dịch vụ dự đoán. Vui lòng thử lại sau.',
      );
    }
    let result: {
      data?: unknown;
      detail?: { code?: string; message?: string };
    };
    try {
      result = await response.json();
    } catch {
      throw new ServiceUnavailableException(
        'Dịch vụ dự đoán trả về phản hồi không hợp lệ.',
      );
    }
    if (!response.ok) {
      // Internal worker authentication failures indicate server configuration,
      // not an expired doctor session. Do not trigger frontend token refresh.
      const status = [409, 422, 503].includes(response.status)
        ? response.status
        : 503;
      const message =
        status === response.status && typeof result.detail?.message === 'string'
          ? result.detail.message
          : 'Dịch vụ dự đoán chưa sẵn sàng.';
      throw new HttpException(message, status);
    }
    if (!result.data || typeof result.data !== 'object') {
      throw new ServiceUnavailableException(
        'Dịch vụ dự đoán trả về phản hồi không hợp lệ.',
      );
    }
    return result;
  }
}
