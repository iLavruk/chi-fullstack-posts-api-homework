import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { Comment } from '../../comments/entities/comment.entity';
import { User } from '../../users/entities/user.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('exhibits')
export class Exhibit {
  @ApiProperty({ example: 1, description: 'Exhibit ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({
    example: 'Exhibit description',
    description: 'Text description of the exhibit/post',
  })
  @Column({ type: 'text' })
  description: string;

  @ApiProperty({
    example: '/uploads/9f45d2c9-7069-4ae1-8e63-69e8f4e2e2b4.jpg',
    required: false,
    nullable: true,
    description: 'Image path',
  })
  @Column({ type: 'varchar', nullable: true })
  imagePath: string | null;

  @Column()
  userId: number;

  @Expose()
  @ManyToOne(() => User, (user) => user.exhibits, {
    eager: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'userId' })
  user: User;

  @OneToMany(() => Comment, (comment) => comment.exhibit)
  comments: Comment[];

  @ApiProperty({
    example: '2026-02-23T15:00:00.000Z',
    description: 'Exhibit creation date',
  })
  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}
