import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExhibitsModule } from '../exhibits/exhibits.module';
import { CommentsController } from './comments.controller';
import { CommentsService } from './comments.service';
import { Comment } from './entities/comment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Comment]), ExhibitsModule],
  controllers: [CommentsController],
  providers: [CommentsService],
})
export class CommentsModule {}
