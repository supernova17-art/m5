const express = require('express');
const app = express();
const books = [
 { id: 1, title: 'Os Maias', author: 'Eça de Queirós' },
 { id: 2, title: 'Mensagem', author: 'Fernando Pessoa' },
 { id: 3, title: 'A Cidade e as Serras', author: 'Eça de Queirós' }
];
app.get('/api/books', (req,res) => {
 let resultado = books;
 if (req.query.author) resultado = resultado.filter(b => b.author.toLowerCase().includes(req.query.author.toLowerCase()));
 if (req.query.search) resultado = resultado.filter(b => b.title.toLowerCase().includes(req.query.search.toLowerCase()));
 res.status(200).json(resultado);
});
app.get('/api/books/:id', (req,res) => {
 const book = books.find(b => b.id === Number(req.params.id));
 if (!book) return res.status(404).json({ erro: 'Livro não encontrado' });
 res.status(200).json(book);
});
app.listen(3000, () => console.log('API de livros em http://localhost:3000'));
