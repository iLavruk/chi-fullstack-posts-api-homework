import { ApiProperty } from '@nestjs/swagger';

export class PublicUserDto {
  @ApiProperty({ example: 1, description: 'User ID' })
  id: number;

  @ApiProperty({ example: 'student@example.com', description: 'User email' })
  email: string;

  @ApiProperty({ example: 'Student', description: 'User name' })
  name: string;

  @ApiProperty({
    example: '2026-02-23T15:00:00.000Z',
    description: 'User creation date',
  })
  createdAt: Date;
}
