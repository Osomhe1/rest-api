import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CreateBookDto } from './dto/createBook.dto';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly bookService: BooksService) {}

  @Get('')
  findAll() {
    return this.bookService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.bookService.findOne(id);
  }

  @Post('')
  createBook(@Body('') createBook: CreateBookDto) {
    return this.bookService.create(createBook);
  }

  @Delete(':id')
  deleteBook(@Param('id') id: string) {
    return this.bookService.delete(id);
  }

  @Put('')
  updateBook(@Param('id') id: string, updateBook: CreateBookDto) {
    return this.bookService.update(id, updateBook);
  }
}
