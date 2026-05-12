import {
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
} from 'class-validator';

export class UpdateUserDto {
  @IsString() @IsOptional() @MinLength(2) firstName?: string;
  @IsString() @IsOptional() @MinLength(2) lastName?: string;
  @IsString() @IsOptional() @MaxLength(300) bio?: string;
  @IsUrl() @IsOptional() profilePicture?: string;
}
