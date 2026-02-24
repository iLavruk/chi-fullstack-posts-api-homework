import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { PublicUserDto } from '../users/dto/public-user.dto';

export interface PostCreatedEvent {
  id: number;
  description: string;
  imagePath: string | null;
  userId: number;
  user: PublicUserDto;
  createdAt: Date;
}

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class PostsGateway {
  @WebSocketServer()
  private server!: Server;

  emitPostCreated(post: PostCreatedEvent): void {
    if (!this.server) {
      return;
    }

    this.server.emit('post.created', post);
  }
}
