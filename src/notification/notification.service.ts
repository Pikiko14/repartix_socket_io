import { Injectable } from '@nestjs/common';
import { NotificationsGateway } from './gateways/notifications.gateway';

@Injectable()
export class NotificationService {
  constructor(private readonly gateway: NotificationsGateway) {}

  create(createNotificationDto: any) {
    console.log(createNotificationDto);
    this.gateway.sendNotificationToRoom(createNotificationDto.room, createNotificationDto);
    return { success: true };
  }
}
