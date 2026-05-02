import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
// import key from './config/key';
import { BooksModule } from './books/books.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import * as Joi from 'joi';

@Module({
  imports: [
    BooksModule,
    MongooseModule,
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URI'),
        retryAttempts: 5,
        retryDelay: 3000,
      }),
    }),
    ConfigModule.forRoot({
      isGlobal: true, // makes it available everywhere
      validationSchema: Joi.object({
        // PORT: Joi.number().required(),
        MONGO_URI: Joi.string().required(),
        // JWT_SECRET: Joi.string().required(),
      }),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
// @Module({
//   imports: [
//     BooksModule,
//     MongooseModule,
//     MongooseModule.forRoot(key.mongoUrl as string),
//     ConfigModule.forRoot({
//       isGlobal: true, // makes it available everywhere
//     }),
//   ],
//   controllers: [AppController],
//   providers: [AppService],
// })
export class AppModule {}
