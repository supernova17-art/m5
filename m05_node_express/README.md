# Módulo 05 — Node.js e Express
**Trabalho realizado por: *Thaniel Jorge***  
Licenciatura em Informática — Programação WEB  
2026/2027

## Exercícios
1. EX01 — First Node Program
2. EX02 — File System
3. EX03 — JSON Data Manager
4. EX04 — HTTP Server (Node HTTP sem Express)
5. EX05 — First Express API
6. EX06 — Routes and Parameters
7. EX07 — CRUD API
8. EX08 — Middleware
9. EX09 — Database (SQL)
10. EX10 — Node Base de Dados SQL
11. EX11 — User Registration
12. EX12 — Login

## Como executar
Cada exercício está numa pasta própria e tem um `package.json` e README. Entra na pasta pretendida, instala dependências (`npm install`) e executa `npm start`. Nos exercícios sem dependências, podes usar diretamente `node app.js`. Cada aplicação utiliza a porta 3000; executa apenas uma de cada vez.

## Notas
- EX04 usa o módulo HTTP nativo, sem Express.
- EX09 contém o SQL para criar a base e as tabelas da biblioteca.
- EX10 precisa de MySQL/MariaDB e do SQL do EX09.
- EX11 e EX12 usam bcryptjs para hashing, mas guardam utilizadores em memória para manter os exercícios simples; não são sistemas de autenticação prontos para produção.
