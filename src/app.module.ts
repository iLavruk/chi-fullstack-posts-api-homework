import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { Comment } from './comments/entities/comment.entity';
import { CommentsModule } from './comments/comments.module';
import { Exhibit } from './exhibits/entities/exhibit.entity';
import { ExhibitsModule } from './exhibits/exhibits.module';
import { User } from './users/entities/user.entity';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqljs',
      autoSave: true,
      location: 'database',
      entities: [User, Exhibit, Comment],
      synchronize: true,
    }),
    UsersModule,
    AuthModule,
    ExhibitsModule,
    CommentsModule,
  ],
})
export class AppModule {}
