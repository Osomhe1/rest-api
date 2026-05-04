import {
  Body,
  Controller,
  Delete,
  Get,
  Header,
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
  @Header('Cache-Control', 'no-store')
  findOne(@Param('id') id: string) {
    return this.bookService.findOne(id);
  }

  @Post('')
  @Header('Cache-Control', 'no-store')
  createBook(@Body('') createBook: CreateBookDto) {
    return this.bookService.create(createBook);
  }

  @Delete(':id')
  @Header('Cache-Control', 'no-store')
  deleteBook(@Param('id') id: string) {
    return this.bookService.delete(id);
  }

  @Put('')
  @Header('Cache-Control', 'no-store')
  updateBook(@Param('id') id: string, updateBook: CreateBookDto) {
    return this.bookService.update(id, updateBook);
  }
}
