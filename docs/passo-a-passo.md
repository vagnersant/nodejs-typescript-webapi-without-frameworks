# Passo a passo para criação deste programa

### Passo 1: Setup inicial do projeto
No terminal:
```
    npm install typescript tsx tsup -D
```
### Passo 2: Criar o arquivo de configuração do Typescript
No terminal:
```
    npx tsc --init
```
No arquivo tsconfig.json:
```
{
  // Visit https://aka.ms/tsconfig to read more about this file
  "compilerOptions": {
    // Basic Options
    "module": "commonjs",
    "target": "es6",

    // Other Outputs
    "outDir": "./dist",

    // Recommended Options
    "strict": true,
    "esModuleInterop": true,
  }
}
```
### Passo 3: Criar os scripts em package.json:
```
  "type": "module",
  "scripts": {
    "start:dev": "tsx src/server.ts",
    "start:watch": "tsx --watch src/server.ts",
    "dist": "tsup src",
    "start:dist": "npm run dist && node dist/server.js"
  },
```
### Passo 4: Criar a estrutura de diretórios do sistema 
```
    .
    └── src
        └── controlers
        └── data
        └── services
```
### Passo 5: Criar o servidor HTTP (sever.ts) 
```
import * as http from 'http';

const server = http.createServer((request: http.IncomingMessage, response: http.ServerResponse) => {
  response.writeHead(200, { 'Content-Type': 'text/plain' });
  response.end('Hello, World!\n');
});

server.listen(process.env.PORT, () => {
  console.log(`Server running at http://localhost:${process.env.PORT}/`);
});
```
Criar o arquivo .env na raiz do projeto:
```
PORT=3000
```
Adicionar a informação da existência do arquivo .env nos scripts (package.json):
```
  "scripts": {
    "start:dev": "tsx --env-file=.env src/server.ts",
    "start:watch": "tsx --watch --env-file=.env src/server.ts",
    "dist": "tsup src",
    "start:dist": "npm run dist && --env-file=.env node dist/server.js"
  },
```
