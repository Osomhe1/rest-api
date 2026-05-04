import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
// import key from './config/key';
import { BooksModule } from './books/books.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import * as Joi from 'joi';
// import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    BooksModule,
    MongooseModule,

    ConfigModule.forRoot({
      isGlobal: true, // makes it available everywhere
      validationSchema: Joi.object({
        // PORT: Joi.number().required(),
        MONGO_URI: Joi.string().required(),
        JWT_SECRET: Joi.string().required(),
        JWT_EXPIRES_IN: Joi.string().required(),
      }),
    }),

    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URI'),
        retryAttempts: 5,
        retryDelay: 3000,
      }),
    }),

    // JwtModule.registerAsync({
    //   inject: [ConfigService],
    //   useFactory: (configService: ConfigService) => {
    //     const secret = configService.get<string>('JWT_SECRET');
    //     console.log('JWT_SECRET:', secret); // debug

    //     return {
    //       secret,
    //       global: true,
    //       signOptions: {
    //         expiresIn: Number(configService.get<string>('JWT_EXPIRES_IN')),
    //       },
    //     };
    //   },
    // }),
    // JwtModule.registerAsync({
    //   inject: [ConfigService],
    //   useFactory: (configService: ConfigService) => ({
    //     secret: configService.get<string>('JWT_SECRET'),
    //     global: true,
    //     signOptions: {
    //       expiresIn: Number(configService.get<string>('JWT_EXPIRES_IN')),
    //     },
    //   }),
    // }),
    AuthModule,
    UsersModule,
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
