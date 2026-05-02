import { Injectable } from '@nestjs/common';
import { CreateBookDto } from './dto/createBook.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Book } from './interface/book.interface';

@Injectable()
export class BooksService {
  constructor(@InjectModel('Book') private readonly bookModel: Model<Book>) {}

  async findAll() {
    return await this.bookModel.find();
  }

  async findOne(id: string) {
    return await this.bookModel.findById(id);
  }

  async update(id: string, updateBookDto: CreateBookDto) {
    return await this.bookModel.findByIdAndUpdate(
      { _id: id, updateBookDto },
      { new: true },
    );
  }

  async delete(id: string) {
    return await this.bookModel.findOneAndDelete({ _id: id });
  }

  async create(createBookDto: CreateBookDto) {
    const newBook = new this.bookModel(createBookDto);
    return await newBook.save();
  }
}
