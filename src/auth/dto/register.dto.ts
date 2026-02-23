import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'student@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Student' })
  @IsString()
  @MinLength(2)
  name: string;

  @ApiProperty({ example: 'qwerty123', minLength: 6 })
  @IsString()
  @MinLength(6)
  password: string;
}
