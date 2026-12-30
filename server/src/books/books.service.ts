import { BadRequestException, Injectable } from '@nestjs/common';
import type { Book } from './book.interface.js';

@Injectable()
export class BooksService {
  private readonly books: Book[] = [];
  private nextId = 1;

  findAll(): Book[] {
    return this.books;
  }

  create(title: unknown): Book {
    if (typeof title !== 'string' || title.trim() === '') {
      throw new BadRequestException('title must be a non-empty string');
    }

    const book: Book = { id: this.nextId++, title: title.trim() };
    this.books.push(book);
    return book;
  }
}
