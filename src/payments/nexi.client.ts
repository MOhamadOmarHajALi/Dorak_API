import { BadGatewayException, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { NexiPayment } from './payments.types.js';

@Injectable()
export class NexiClient {
  private readonly log = new Logger(NexiClient.name);

  constructor(private readonly config: ConfigService) {}

  private async call<T>(path: string, init?: RequestInit): Promise<T> {
    const base = this.config.get<string>('NEXI_BASE_URL') ?? 'https://test.api.dibspayment.eu';
    const res = await fetch(`${base}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        Authorization: this.config.getOrThrow<string>('NEXI_SECRET_KEY'),
      },
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) {
      this.log.error(`Nexi ${path} -> ${res.status}: ${await res.text()}`);
      throw new BadGatewayException({ code: 'nexi_error', message: 'تعذّر الاتصال ببوابة الدفع' });
    }
    return (await res.json()) as T;
  }

  createPayment(body: unknown) {
    return this.call<{ paymentId: string; hostedPaymentPageUrl: string }>('/v1/payments', {
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  getPayment(id: string) {
    return this.call<NexiPayment>(`/v1/payments/${id}`);
  }
}