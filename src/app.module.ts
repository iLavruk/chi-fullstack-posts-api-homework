import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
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
      entities: [User, Exhibit],
      synchronize: true,
    }),
    UsersModule,
    AuthModule,
    ExhibitsModule,
  ],
})
export class AppModule {}
