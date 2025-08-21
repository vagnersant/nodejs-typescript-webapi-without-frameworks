import * as http from 'http';
import { getAllBooks, getBookByTitle } from './controllers/books-controller';
import { Routes } from './routes/routes';
import { HttpMethod } from './utils/http-methods';
import { StatusCode } from './utils/status-code';

export const app = async (request: http.IncomingMessage, response: http.ServerResponse) => {

    const baseUrl = request.url?.split('?')[0] || [];
    
    if (request.method === HttpMethod.GET && baseUrl === Routes.BOOKS) {
        await getAllBooks(request, response);
    } else if (request.method === HttpMethod.GET && baseUrl === Routes.SEARCH_BOOK) {
        await getBookByTitle(request, response);
    } else {
       response.writeHead(StatusCode.NOT_FOUND);
       response.end();
    }
}