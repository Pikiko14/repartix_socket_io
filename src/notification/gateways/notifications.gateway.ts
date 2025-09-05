// src/notification/strategies/notifications.gateway.ts
import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  ConnectedSocket,
  MessageBody,
} from '@nestjs/websockets';
import { envs } from 'src/configuration';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway(envs.port_socket || 3050, {
  cors: {
    origin: '*', // cámbialo al dominio de tu frontend en producción
  },
})
export class NotificationsGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  logger = new Logger(NotificationsGateway.name);

  @WebSocketServer()
  server: Server;

  handleConnection(client: Socket) {
    this.logger.log(`✅ Cliente conectado: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`❌ Cliente desconectado: ${client.id}`);
  }

  /**
   * Cliente se une a una sala (ej: room-<userId>)
   */
  @SubscribeMessage('joinRoom')
  handleJoinRoom(
    @MessageBody() room: string,
    @ConnectedSocket() client: Socket,
  ) {
    if (!room) {
      client.emit('error', { message: 'Room name is required' });
      return;
    }

    client.join(room);
    this.logger.verbose(`📌 Cliente ${client.id} unido a la sala: ${room}`);
    client.emit('joinedRoom', { room });
  }

  @SubscribeMessage('leaveRoom')
  handleLeaveRoom(
    @MessageBody() room: string,
    @ConnectedSocket() client: Socket,
  ) {
    client.leave(room);
    this.logger.error(`🚪 Cliente ${client.id} salió de la sala ${room}`);
    client.emit('leftRoom', { room });
  }

  /**
   * Emitir notificación a todos los clientes conectados
   */
  sendNotification(notification: any) {
    this.server.emit('notification', notification);
  }

  /**
   * Emitir notificación a una sala específica
   */
  sendNotificationToRoom(room: string, notification: any) {
    this.server.to(room).emit('notification', notification);
    this.logger.verbose(`📤 Notificación enviada a la sala ${room}`);
  }
}
