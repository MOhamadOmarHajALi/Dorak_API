import { Module } from '@nestjs/common';
import { NexiClient } from './nexi.client.js';
import { AdminPaymentsController, PaymentsController } from './payments.controller.js';
import { PaymentsService } from './payments.service.js';

@Module({
  controllers: [PaymentsController, AdminPaymentsController],
  providers: [PaymentsService, NexiClient],
})
export class PaymentsModule {}