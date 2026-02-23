import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { randomUUID } from 'node:crypto';
import { diskStorage } from 'multer';
import { extname } from 'node:path';
import { FileInterceptor } from '@nestjs/platform-express';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { PublicUserDto } from '../users/dto/public-user.dto';
import { CreateExhibitDto } from './dto/create-exhibit.dto';
import { Exhibit } from './entities/exhibit.entity';
import { ExhibitsService } from './exhibits.service';

@ApiTags('Exhibits')
@Controller('exhibits')
export class ExhibitsController {
  constructor(private readonly exhibitsService: ExhibitsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads',
        filename: (_req, file, callback) => {
          const uniqueFileName = `${randomUUID()}${extname(file.originalname)}`;
          callback(null, uniqueFileName);
        },
      }),
    }),
  )
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Create a new exhibit' })
  @ApiCreatedResponse({
    description: 'Exhibit created successfully',
    type: Exhibit,
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        image: { type: 'string', format: 'binary' },
        description: { type: 'string' },
      },
      required: ['description'],
    },
  })
  create(
    @Body() dto: CreateExhibitDto,
    @CurrentUser() user: PublicUserDto,
    @UploadedFile() file?: Express.Multer.File,
  ): Promise<Exhibit> {
    return this.exhibitsService.create(dto, user.id, file?.filename);
  }

  @Get()
  @ApiOperation({ summary: 'Get all exhibits' })
  @ApiOkResponse({ type: Exhibit, isArray: true })
  findAll(): Promise<Exhibit[]> {
    return this.exhibitsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get exhibit by ID' })
  @ApiOkResponse({ type: Exhibit })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Exhibit> {
    return this.exhibitsService.findOne(id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Delete exhibit' })
  @ApiNoContentResponse({ description: 'Exhibit deleted successfully' })
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: PublicUserDto,
  ): Promise<void> {
    await this.exhibitsService.remove(id, user.id);
  }
}
