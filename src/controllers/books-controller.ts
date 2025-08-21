import { IncomingMessage, ServerResponse } from 'http';
import { serviceListBooks } from '../services/list-books-service';
import { serviceSearchBookByTitle } from '../services/search-book-by-title-service';
import { ContentType } from '../utils/content-type';
import { BooksDTO } from '../models/i-books-dto';

export const getAllBooks = async (request: IncomingMessage, response: ServerResponse) => {
    // Lógica para obter todos os livros
    const data: BooksDTO = await serviceListBooks();
    response.writeHead(data.statusCode, { 'Content-Type': ContentType.JSON });
    response.write(JSON.stringify(data.content));
    response.end();
}

export const getBookByTitle = async (request: IncomingMessage, response: ServerResponse) => {
    // Lógica para buscar um livro específico pelo título
    const data: BooksDTO = await serviceSearchBookByTitle(request.url);
    response.writeHead(data.statusCode, { 'Content-Type': ContentType.JSON });
    response.write(JSON.stringify(data.content));
    response.end();
}