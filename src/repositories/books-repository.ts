import fs from "fs";
import path from "path";
import { iBookModel } from "../models/i-book-model";

const pathToBooks = path.join(__dirname, '../repositories/books.json');

// Retorna todos os livros de books.json.
export const booksRepository = (title?: string): Promise<iBookModel[]> => {
    const language = (process.env.LANGUAGE as BufferEncoding);
    const books = fs.readFileSync(pathToBooks, language);
    let parsedBooks: iBookModel[] = JSON.parse(books);

    if (title) {
        // Busca um livro específico pelo título
        parsedBooks = parsedBooks.filter((book: iBookModel) => book.title === title);
        if (parsedBooks.length === 0) {
            return Promise.resolve([]);
        }
    }

    return Promise.resolve(parsedBooks);
}