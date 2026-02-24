import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RealtimeModule } from '../realtime/realtime.module';
import { Exhibit } from './entities/exhibit.entity';
import { ExhibitsController } from './exhibits.controller';
import { ExhibitsService } from './exhibits.service';

@Module({
  imports: [TypeOrmModule.forFeature([Exhibit]), RealtimeModule],
  providers: [ExhibitsService],
  controllers: [ExhibitsController],
  exports: [ExhibitsService],
})
export class ExhibitsModule {}
