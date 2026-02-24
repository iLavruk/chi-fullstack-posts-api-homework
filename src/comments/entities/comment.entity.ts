import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { Exhibit } from '../../exhibits/entities/exhibit.entity';
import { User } from '../../users/entities/user.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('comments')
export class Comment {
  @ApiProperty({ example: 1, description: 'Comment ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({
    example: 'Great post, thanks for sharing!',
    description: 'Comment text',
  })
  @Column({ type: 'text' })
  content: string;

  @ApiProperty({ example: 1, description: 'Exhibit ID that this comment belongs to' })
  @Column()
  exhibitId: number;

  @ApiProperty({ example: 3, description: 'Comment author ID' })
  @Column()
  userId: number;

  @ManyToOne(() => Exhibit, (exhibit) => exhibit.comments, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'exhibitId' })
  exhibit: Exhibit;

  @Expose()
  @ManyToOne(() => User, (user) => user.comments, {
    eager: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'userId' })
  user: User;

  @ApiProperty({
    example: '2026-02-24T09:15:00.000Z',
    description: 'Comment creation date',
  })
  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}
