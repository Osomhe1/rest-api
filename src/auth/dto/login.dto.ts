import { IsEmail, IsString } from 'class-validator';

export class LoginDto {
  //   @IsString()
  //   userName?: string;

  @IsEmail()
  email?: string;
  @IsString()
  password: string;
}
