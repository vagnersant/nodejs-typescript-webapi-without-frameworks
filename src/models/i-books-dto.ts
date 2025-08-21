import { iBookModel } from "./i-book-model";

export interface BooksDTO {
    statusCode: number;
    content: iBookModel[]
}