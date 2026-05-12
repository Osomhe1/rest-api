import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  IsStrongPassword,
} from 'class-validator';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ require: true, trim: true })
  @IsString()
  name: string;

  @Prop({ require: true, unique: true, lowercase: true, trim: true })
  @IsString()
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @Prop({ require: true, trim: true })
  @IsString()
  @IsNotEmpty()
  @IsStrongPassword({ minLength: 8 })
  password: string;

  @Prop({ require: true, unique: true, lowercase: true, trim: true })
  @IsString()
  @IsNotEmpty()
  userName: string;

  @Prop({ default: null })
  profilePicture: string; // URL string

  @Prop({ default: null })
  bio: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
