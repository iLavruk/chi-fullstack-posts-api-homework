import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExhibitsService } from '../exhibits/exhibits.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { Comment } from './entities/comment.entity';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comment)
    private readonly commentsRepository: Repository<Comment>,
    private readonly exhibitsService: ExhibitsService,
  ) {}

  async create(
    exhibitId: number,
    userId: number,
    dto: CreateCommentDto,
  ): Promise<Comment> {
    await this.exhibitsService.findOne(exhibitId);

    const comment = this.commentsRepository.create({
      content: dto.content,
      exhibitId,
      userId,
    });

    return this.commentsRepository.save(comment);
  }

  async findAllByExhibit(exhibitId: number): Promise<Comment[]> {
    await this.exhibitsService.findOne(exhibitId);

    return this.commentsRepository.find({
      where: { exhibitId },
      order: { createdAt: 'ASC' },
    });
  }

  async remove(id: number, currentUserId: number): Promise<void> {
    const comment = await this.commentsRepository.findOne({
      where: { id },
    });

    if (!comment) {
      throw new NotFoundException('Comment not found');
    }

    if (comment.userId !== currentUserId) {
      throw new ForbiddenException('You can delete only your own comments');
    }

    await this.commentsRepository.remove(comment);
  }
}
