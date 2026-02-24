import { Module } from '@nestjs/common';
import { PostsGateway } from './posts.gateway';

@Module({
  providers: [PostsGateway],
  exports: [PostsGateway],
})
export class RealtimeModule {}
