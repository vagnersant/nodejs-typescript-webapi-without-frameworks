# 📚 Book Library Manager

## Descrição
O **Book Library Manager** é uma aplicação simples para gerenciar livros, permitindo centralizar e organizar títulos em categorias como **ficção**, **suspense**, **romance** e **fantasia**.  
Além de listar e filtrar por título, a aplicação permite consultar informações sobre um autor específico, incluindo os livros que ele escreveu.

---

## Funcionalidades

1. **Listar livros por gênero**  
   - Os livros são organizados por categorias como ficção, romance, fantasia e suspense.

2. **Filtrar livros por título**  
   - Busca específica de um livro pelo título.

3. **Listar livros de um autor específico** *(nova funcionalidade)*  
   - Retorna todos os livros escritos por um determinado autor.

---

## Endpoints

### 1️⃣ Listar livros por gênero
**Endpoint:**
```
GET /list
```
**Descrição:** Retorna todos os livros organizados por gênero.  

**Exemplo de resposta:**
```json
[
  {
    "title": "O Senhor dos Anéis",
    "author": "J.R.R. Tolkien",
    "cover": "https://link.com/imagem.jpg",
    "genre": ["fantasia", "aventura"]
  },
  {
    "title": "1984",
    "author": "George Orwell",
    "cover": "https://link.com/imagem2.jpg",
    "genre": ["ficção", "distopia"]
  }
]
```

---

### 2️⃣ Filtrar por título
**Endpoint:**
```
GET /book?title={nome}
```
**Descrição:** Retorna um ou mais livros que contenham o título informado.

---

### 3️⃣ Listar livros por autor *(nova funcionalidade)*
**Endpoint:**
```
GET /author?name={nome}
```
**Descrição:** Retorna todos os livros escritos pelo autor informado.

**Exemplo de requisição:**
```
GET /author?name=George Orwell
```

**Exemplo de resposta:**
```json
[
  {
    "title": "1984",
    "author": "George Orwell",
    "cover": "https://link.com/imagem2.jpg",
    "genre": ["ficção", "distopia"]
  },
  {
    "title": "A Revolução dos Bichos",
    "author": "George Orwell",
    "cover": "https://link.com/imagem3.jpg",
    "genre": ["ficção", "política"]
  }
]
```

---

## Tecnologias Utilizadas

- **TypeScript**: Linguagem de programação utilizada para o desenvolvimento do projeto.
- **Tsup**: Ferramenta de construção e empacotamento para projetos TypeScript.
- **Tsx**: Compilador TypeScript que suporta a construção de projetos.
- **Node.js**: Ambiente de execução JavaScript que permite executar código JavaScript no servidor.
- **@types/node**: Pacote de definições de tipos para Node.js para auxiliar no desenvolvimento com TypeScript.

---

## Como Utilizar

1. Clone este repositório:
```bash
git clone https://github.com/vagnersant/book-library-manager.git
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor em modo desenvolvimento:
```bash
npm run start:dev
```

4. Acesse os endpoints:
   - `GET /list` → Lista livros por gênero.
   - `GET /book?title={nome}` → Filtra por título.
   - `GET /author?name={nome}` → Lista livros de um autor.

---

## Contribuição
Contribuições são bem-vindas!  
Abra uma *issue* ou envie um *pull request* para sugerir melhorias.

---

## Licença
Este projeto está licenciado sob a **MIT License**.
