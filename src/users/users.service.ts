import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from 'src/auth/schemas/user.schema';
import * as bcrypt from 'bcrypt';
import { Book } from 'src/books/interface/book.interface';
import { ChangePasswordDto } from './dto/change-password.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  // async findUserByName (){
  //     return await this.userModel.find();
  // }
  constructor(
    @InjectModel(User.name) private UserModal: Model<User>,
    @InjectModel('Book') private BookModal: Model<Book>,
  ) {}

  async findById(id: string): Promise<User> {
    return (await this.UserModal.findById(id).select(
      '-password',
    )) as Promise<User>;
  }

  async getProfile(id: string): Promise<User> {
    const user = await this.UserModal.findById(id).select('-password');
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async updateProfile(id: string, dto: UpdateUserDto): Promise<User> {
    return (await this.UserModal.findByIdAndUpdate(id, dto, {
      new: true,
    }).select('-password')) as Promise<User>;
  }

  async changePassword(id: string, dto: ChangePasswordDto): Promise<void> {
    const user = await this.UserModal.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const isMatch = await bcrypt.compare(dto.currentPassword, user.password);

    if (!isMatch)
      throw new BadRequestException('Current password is incorrect');

    const hashed = await bcrypt.hash(dto.newPassword, 10);
    await this.UserModal.findByIdAndUpdate(id, { password: hashed });
  }

  async deleteAccount(id: string): Promise<void> {
    await this.UserModal.findByIdAndDelete(id);
    await this.BookModal.deleteMany({ createdBy: id }); // cascade delete
  }

  async getUserBooks(id: string) {
    return this.BookModal.find({ createdBy: id }).sort({ createdAt: -1 });
  }
}
