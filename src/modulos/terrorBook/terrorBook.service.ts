import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { Book, booksData } from 'src/data/biblioteca_terror';
import { CreateTerrorBookDto } from './dto/create-terrorBook.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { AdvancedSearchDto } from './dto/advande-search.dto';
import { UpdateTerrorBookDto } from './dto/update-terrorBook.dto';

@Injectable()
export class TerrorBookService {
  private terrorBook: Book[] = structuredClone(booksData);

  // Helper para normalizar strings (eliminar acentos y poner en minúsculas)
  private normalizeString(str: string): string {
    return str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  // Helper para asegurar la URL completa de la imagen
  private addBaseUrlToImages(books: Book[]): Book[] {
    const BASE_URL = process.env.BACKEND_URL || 'http://localhost:3000';
    return books.map((book) => ({
      ...book,
      image: book.image.startsWith('http') ? book.image : `${BASE_URL}/${book.image}`,
    }));
  }

  create(createTerrorBookDto: CreateTerrorBookDto) {
    const book = {
      ...createTerrorBookDto,
      id: `${this.terrorBook.length + 1}`,
      slug: createTerrorBookDto.name.toLowerCase().replace(/ /g, '-'),
    };
    this.terrorBook.push(book);
    return book;
  }

  findAll(paginationDto: PaginationDto) {
    const { limit = 6, offset = 0, category = 'all' } = paginationDto;
    let books = [...this.terrorBook];

    if (category !== 'all') {
      books = books.filter(
        (book) => book.subgenre.toLowerCase() === category.toLowerCase(),
      );
    }

    const total = books.length;
    books = books.slice(offset, offset + limit);

    return {
      total,
      pages: Math.ceil(total / limit),
      books: this.addBaseUrlToImages(books),
    };
  }

  findOne(idOrSlug: string) {
    const book = this.terrorBook.find(
      (book) => book.id === idOrSlug || book.slug === idOrSlug,
    );
    if (!book) throw new NotFoundException('Book not found');
    
    // Devolvemos con la imagen procesada
    return this.addBaseUrlToImages([book])[0];
  }

  update(id: string, updateTerrorBookDto: UpdateTerrorBookDto) {
    const book = this.findOne(id);
    const updatedBook = { ...book, ...updateTerrorBookDto };
    return updatedBook;
  }

  remove(id: string) {
    const book = this.findOne(id);
    this.terrorBook = this.terrorBook.filter((b) => b.id !== id);
    return book;
  }

  getBooksSummary() {
    const books = this.terrorBook;
    if (books.length === 0) {
      return { totalBooks: 0, mostTerrifyingBook: null, highestRatedBook: null, readCount: 0, pendingCount: 0, readingCount: 0 };
    }

    const mostTerrifyingBook = books.reduce((max, book) => book.terror > max.terror ? book : max);
    const highestRatedBook = books.reduce((max, book) => book.rating > max.rating ? book : max);

    return {
      totalBooks: books.length,
      mostTerrifyingBook: this.addBaseUrlToImages([mostTerrifyingBook])[0],
      highestRatedBook: this.addBaseUrlToImages([highestRatedBook])[0],
      readCount: books.filter(b => b.readStatus === 'Leído').length,
      pendingCount: books.filter(b => b.readStatus === 'Pendiente').length,
      readingCount: books.filter(b => b.readStatus === 'Leyendo').length,
    };
  }

  findByAdvancedSearch(advancedSearchDto: AdvancedSearchDto) {
    const { name, author, subgenre, readStatus, terror } = advancedSearchDto;

    if (!name && !author && !subgenre && !readStatus && !terror) {
      throw new BadRequestException('Al menos un parámetro de búsqueda es requerido');
    }

    let filteredBooks = [...this.terrorBook];

    if (name) {
      const normalizedName = this.normalizeString(name);
      filteredBooks = filteredBooks.filter(
        (book) =>
          this.normalizeString(book.name).includes(normalizedName) ||
          this.normalizeString(book.author).includes(normalizedName),
      );
    }

    if (author) {
      const normalizedAuthor = this.normalizeString(author);
      filteredBooks = filteredBooks.filter((book) =>
        this.normalizeString(book.author).includes(normalizedAuthor),
      );
    }

    if (subgenre) {
      filteredBooks = filteredBooks.filter((book) =>
        book.subgenre.toLowerCase().includes(subgenre.toLowerCase()),
      );
    }

    if (readStatus) {
      filteredBooks = filteredBooks.filter((book) =>
        book.readStatus.toLowerCase().includes(readStatus.toLowerCase()),
      );
    }

    if (terror) {
      filteredBooks = filteredBooks.filter((book) => book.terror >= terror);
    }

    return this.addBaseUrlToImages(filteredBooks.sort((a, b) => a.name.localeCompare(b.name)));
  }
}