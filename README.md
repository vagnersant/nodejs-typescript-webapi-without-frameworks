# 📚 Book Library Manager

## Descrição
O **Book Library Manager** é uma aplicação simples para gerenciar livros, permitindo centralizar e organizar títulos em categorias como **ficção**, **suspense**, **romance** e **fantasia**.  
A aplicação permite consultar informações completas sobre todos os livros encontrados e sobre um livro específico.

---

## Funcionalidades

1. **Listar livros**  
   - Os livros são retornados de acordo com sua ordem de inserção na base de dados.

2. **Filtrar livros por título**  
   - Busca específica de um livro pelo título.

---

## Endpoints

### 1️⃣ Listar livros por gênero
**Endpoint:**
```
GET /list
```
**Descrição:** Retorna todos os livros organizados por gênero.  

---

### 2️⃣ Filtrar por título
**Endpoint:**
```
GET /book?t={nome}
```
**Descrição:** Retorna um ou mais livros que contenham o título informado.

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
git clone https://github.com/vagnersant/nodejs-typescript-webapi-without-frameworks.git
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
   - `GET /book?t={nome}` → Filtra por título.
   - `GET /author?n={nome}` → Lista livros de um autor.

---

## Contribuição
Contribuições são bem-vindas!  
Abra uma *issue* ou envie um *pull request* para sugerir melhorias.

---

## Licença
Este projeto está licenciado sob a **MIT License**.
