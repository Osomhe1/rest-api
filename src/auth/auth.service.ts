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
    const { email, password, userName } = loginData;

    if (!email && !userName) {
      throw new BadRequestException('Email or username is required');
    }

    const emailExists = await this.UserModal.findOne({
      $or: [...(email ? [{ email }] : []), ...(userName ? [{ userName }] : [])],
    });

    if (!emailExists) {
      throw new UnauthorizedException('Invalid login credentials');
    }

    const passwordMatch = await bcrypt.compare(password, emailExists.password);

    if (!passwordMatch) {
      throw new UnauthorizedException('Invalid login credentials');
    }

    const tokens = await this.generateTokens(emailExists._id.toString());
    return {
      ...tokens,
      message: 'Login successful',
      user: {
        name: emailExists.name,
        email: emailExists.email,
        userName: emailExists.userName,
        _id: emailExists._id,
      },
    };
  }

  async refreshToken(oldRefreshToken: string) {
    const storedToken = await this.RefreshTokenModal.findOneAndDelete({
      token: oldRefreshToken,
    });

    if (!storedToken) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    if (storedToken.expiresAt < new Date()) {
      await this.RefreshTokenModal.deleteOne({ token: oldRefreshToken });
      throw new UnauthorizedException('Refresh token expired');
    }

    await this.removeRefreshToken(oldRefreshToken);

    return await this.generateTokens(storedToken.userId.toString());
  }

  async generateTokens(userId: string) {
    const accessToken = this.jwtService.sign({ userId });
    const refreshToken = uuidv4();

    await this.storeRefreshToken(refreshToken, userId);

    return { accessToken, refreshToken, message: 'Login successful' };
  }

  async storeRefreshToken(token: string, userId: string) {
    const expiryDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    await this.RefreshTokenModal.updateOne(
      {
        userId,
      },
      { $set: { token, expiryDate } },
      { upsert: true },
    );
  }

  async removeRefreshToken(token: string) {
    await this.RefreshTokenModal.deleteOne({ token });
  }
}
