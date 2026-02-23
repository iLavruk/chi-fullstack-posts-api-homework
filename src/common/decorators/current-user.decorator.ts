import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { PublicUserDto } from '../../users/dto/public-user.dto';

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): PublicUserDto => {
    const request = ctx.switchToHttp().getRequest<{ user: PublicUserDto }>();
    return request.user;
  },
);
