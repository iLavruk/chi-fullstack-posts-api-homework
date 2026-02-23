import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class CreateExhibitDto {
  @ApiProperty({
    example: 'This is my first post in the training API.',
    description: 'Exhibit/post description',
  })
  @IsString()
  @MinLength(1)
  description: string;
}
