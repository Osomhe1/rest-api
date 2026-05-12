import { Body, Controller, Delete, Get, HttpCode, Patch } from '@nestjs/common';
import { UsersService } from './users.service';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { UpdateUserDto } from './dto/update-user.dto';
import { ChangePasswordDto } from './dto/change-password.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  getProfile(@CurrentUser() user) {
    return this.usersService.getProfile(user.userId as string);
  }

  @Patch('me')
  updateProfile(@CurrentUser() user, @Body() dto: UpdateUserDto) {
    return this.usersService.updateProfile(user.userId as string, dto);
  }

  @Patch('me/password')
  changePassword(@CurrentUser() user, @Body() dto: ChangePasswordDto) {
    return this.usersService.changePassword(user.userId as string, dto);
  }

  @Delete('me')
  @HttpCode(204)
  deleteAccount(@CurrentUser() user) {
    return this.usersService.deleteAccount(user.userId as string);
  }

  @Get('me/books')
  getMyBooks(@CurrentUser() user) {
    return this.usersService.getUserBooks(user.userId as string);
  }
}
