import { IsNotEmpty, IsNumber, IsString, MinLength } from 'class-validator';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @MinLength(10)
  description: string;

  @IsNumber()
  price: number;

  @IsNumber()
  @IsNotEmpty()
  count: number;

  @IsString()
  image: string;

  @IsString()
  type: string;
}
