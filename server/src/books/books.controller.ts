import { Body, Controller, Get, Post } from '@nestjs/common';
import type { Book } from './book.interface.js';
import { BooksService } from './books.service.js';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Post()
  create(@Body('title') title: unknown): Book {
    return this.booksService.create(title);
  }
}
