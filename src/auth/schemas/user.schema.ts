import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  IsStrongPassword,
} from 'class-validator';
import { Document } from 'mongoose';

@Schema()
export class User extends Document {
  @Prop({ require: true })
  @IsString()
  name: string;

  @Prop({ require: true, unique: true })
  @IsString()
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @Prop({ require: true })
  @IsString()
  @IsNotEmpty()
  @IsStrongPassword({ minLength: 8 })
  password: string;

  @Prop({ require: true, unique: true })
  @IsString()
  @IsNotEmpty()
  userName: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
