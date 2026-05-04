import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { SignUpDto } from './dto/signUp.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { RefreshToken } from './schemas/refresh-token.schema';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private UserModal: Model<User>,
    @InjectModel(RefreshToken.name)
    private RefreshTokenModal: Model<RefreshToken>,
    private jwtService: JwtService,
  ) {}

  async signUp(signUpData: SignUpDto) {
    const { name, userName, email, password } = signUpData;
    const emailInUse = await this.UserModal.findOne({
      email: email,
    });

    if (emailInUse) {
      throw new BadRequestException('Email already in use');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await this.UserModal.create({
      name,
      userName,
      email,
      password: hashedPassword,
    });

    return { message: 'User created successfully' };
  }

  async login(loginData: LoginDto) {
    // const { email, password, userName } = loginData;
    const { email, password } = loginData;

    const emailExists = await this.UserModal.findOne({
      email: email,
    });

    // const userNameExists = await this.UserModal.findOne({
    //   userName: userName,
    // });

    if (!emailExists) {
      throw new UnauthorizedException('Invalid login credentials');
    }

    const passwordMatch = await bcrypt.compare(password, emailExists.password);

    if (!passwordMatch) {
      throw new UnauthorizedException('Invalid login credentials');
    }

    return await this.generateTokens(emailExists._id.toString());
  }

  async generateTokens(userId: string) {
    const accessToken = this.jwtService.sign({ userId });
    const refreshToken = uuidv4();

    await this.storeRefreshToken(refreshToken, userId);

    return { accessToken, refreshToken, message: 'Login successful' };
  }

  async storeRefreshToken(token: string, userId: string) {
    await this.RefreshTokenModal.create({
      token,
      userId,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    });
  }

  async removeRefreshToken(token: string) {
    await this.RefreshTokenModal.deleteOne({ token });
  }
}
