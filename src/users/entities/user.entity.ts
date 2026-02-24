import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { Comment } from '../../comments/entities/comment.entity';
import { Exhibit } from '../../exhibits/entities/exhibit.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class User {
  @ApiProperty({ example: 1, description: 'User ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'student@example.com', description: 'User email' })
  @Column({ unique: true })
  email: string;

  @ApiProperty({ example: 'Student', description: 'User name' })
  @Column()
  name: string;

  @Exclude()
  @Column()
  password: string;

  @OneToMany(() => Exhibit, (exhibit) => exhibit.user, { cascade: true })
  @ApiProperty({
    type: () => [Exhibit],
    description: 'List of exhibits created by the user',
  })
  exhibits: Exhibit[];

  @OneToMany(() => Comment, (comment) => comment.user)
  comments: Comment[];

  @ApiProperty({
    example: '2026-02-23T15:00:00.000Z',
    description: 'User creation date',
  })
  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}
