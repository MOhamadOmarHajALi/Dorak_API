import { Module } from '@nestjs/common';
import { AdminEventsController, PublicEventsController } from './events.controller.js';
import { EventsService } from './events.service.js';

@Module({
  controllers: [PublicEventsController, AdminEventsController],
  providers: [EventsService],
})
export class EventsModule {}