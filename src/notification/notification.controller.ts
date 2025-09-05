import { Controller } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @MessagePattern('create-websocket-notification')
  create(@Payload() createNotificationDto: any) {
    return this.notificationService.create(createNotificationDto);
  }
}
