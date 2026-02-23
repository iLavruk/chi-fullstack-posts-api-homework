import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Exhibit } from './entities/exhibit.entity';
import { ExhibitsController } from './exhibits.controller';
import { ExhibitsService } from './exhibits.service';

@Module({
  imports: [TypeOrmModule.forFeature([Exhibit])],
  providers: [ExhibitsService],
  controllers: [ExhibitsController],
  exports: [ExhibitsService],
})
export class ExhibitsModule {}
