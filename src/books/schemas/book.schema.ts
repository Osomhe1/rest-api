import * as mongoose from 'mongoose';

export const BookSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  count: Number,
  image: String,
  type: String,
});
