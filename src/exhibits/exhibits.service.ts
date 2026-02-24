import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { unlink } from 'node:fs/promises';
import { join } from 'node:path';
import { Repository } from 'typeorm';
import { PostCreatedEvent, PostsGateway } from '../realtime/posts.gateway';
import { CreateExhibitDto } from './dto/create-exhibit.dto';
import { Exhibit } from './entities/exhibit.entity';

@Injectable()
export class ExhibitsService {
  constructor(
    @InjectRepository(Exhibit)
    private readonly exhibitsRepository: Repository<Exhibit>,
    private readonly postsGateway: PostsGateway,
  ) {}

  async create(
    dto: CreateExhibitDto,
    userId: number,
    imageFileName?: string,
  ): Promise<Exhibit> {
    const exhibit = this.exhibitsRepository.create({
      description: dto.description,
      userId,
      imagePath: imageFileName ? `/uploads/${imageFileName}` : null,
    });

    const savedExhibit = await this.exhibitsRepository.save(exhibit);
    const createdExhibit = await this.findOne(savedExhibit.id);

    this.postsGateway.emitPostCreated(
      this.buildPostCreatedEvent(createdExhibit),
    );

    return createdExhibit;
  }

  async findAll(): Promise<Exhibit[]> {
    return this.exhibitsRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Exhibit> {
    const exhibit = await this.exhibitsRepository.findOne({ where: { id } });

    if (!exhibit) {
      throw new NotFoundException('Exhibit not found');
    }

    return exhibit;
  }

  async remove(id: number, currentUserId: number): Promise<void> {
    const exhibit = await this.findOne(id);

    if (exhibit.userId !== currentUserId) {
      throw new ForbiddenException('You can delete only your own exhibits');
    }

    await this.exhibitsRepository.remove(exhibit);

    if (exhibit.imagePath) {
      const fileName = exhibit.imagePath.replace('/uploads/', '');
      const filePath = join(process.cwd(), 'uploads', fileName);
      await unlink(filePath).catch(() => undefined);
    }
  }

  private buildPostCreatedEvent(exhibit: Exhibit): PostCreatedEvent {
    return {
      id: exhibit.id,
      description: exhibit.description,
      imagePath: exhibit.imagePath,
      userId: exhibit.userId,
      user: {
        id: exhibit.user.id,
        email: exhibit.user.email,
        name: exhibit.user.name,
        createdAt: exhibit.user.createdAt,
      },
      createdAt: exhibit.createdAt,
    };
  }
}
