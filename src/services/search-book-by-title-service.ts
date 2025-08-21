import { BooksDTO } from "../models/i-books-dto";
import { booksRepository } from "../repositories/books-repository";
import { StatusCode } from "../utils/status-code";

export const serviceSearchBookByTitle = async (request: string | undefined) : Promise<BooksDTO> => {
    const title = decodeURIComponent(request?.split('?t=')[1] || '');

    let responseFormat: BooksDTO = {
        statusCode: StatusCode.NO_CONTENT,
        content: await booksRepository(title)
    };

    responseFormat.statusCode = responseFormat.content.length === 0 ? StatusCode.NO_CONTENT : StatusCode.OK;

    return responseFormat;
}