import { Module } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { NotificationController } from './notification.controller';
import { NotificationsGateway } from './gateways/notifications.gateway';

@Module({
  controllers: [NotificationController],
  providers: [NotificationService, NotificationsGateway],
})
export class NotificationModule {}
