import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class CreateCommentDto {
  @ApiProperty({
    example: 'Great post, thanks for sharing!',
    description: 'Comment text',
  })
  @IsString()
  @MinLength(1)
  content: string;
}
