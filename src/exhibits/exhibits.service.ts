import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { unlink } from 'node:fs/promises';
import { join } from 'node:path';
import { Repository } from 'typeorm';
import { CreateExhibitDto } from './dto/create-exhibit.dto';
import { Exhibit } from './entities/exhibit.entity';

@Injectable()
export class ExhibitsService {
  constructor(
    @InjectRepository(Exhibit)
    private readonly exhibitsRepository: Repository<Exhibit>,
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

    return this.exhibitsRepository.save(exhibit);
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
}
