import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { PublicUserDto } from '../users/dto/public-user.dto';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { Comment } from './entities/comment.entity';

@ApiTags('Comments')
@Controller()
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post('exhibits/:exhibitId/comments')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Create a comment for an exhibit/post' })
  @ApiCreatedResponse({ type: Comment })
  create(
    @Param('exhibitId', ParseIntPipe) exhibitId: number,
    @Body() dto: CreateCommentDto,
    @CurrentUser() user: PublicUserDto,
  ): Promise<Comment> {
    return this.commentsService.create(exhibitId, user.id, dto);
  }

  @Get('exhibits/:exhibitId/comments')
  @ApiOperation({ summary: 'Get comments for an exhibit/post' })
  @ApiOkResponse({ type: Comment, isArray: true })
  findAllByExhibit(
    @Param('exhibitId', ParseIntPipe) exhibitId: number,
  ): Promise<Comment[]> {
    return this.commentsService.findAllByExhibit(exhibitId);
  }

  @Delete('comments/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Delete comment by ID' })
  @ApiNoContentResponse({ description: 'Comment deleted successfully' })
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: PublicUserDto,
  ): Promise<void> {
    await this.commentsService.remove(id, user.id);
  }
}
