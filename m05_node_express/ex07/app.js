const express = require('express'); const app = express(); app.use(express.json());
let books = [{id:1,title:'Mensagem',author:'Fernando Pessoa'}]; let nextId=2;
app.get('/api/books',(req,res)=>res.status(200).json(books));
app.post('/api/books',(req,res)=>{ const {title,author}=req.body; if(!title||!author) return res.status(400).json({erro:'title e author são obrigatórios'}); const b={id:nextId++,title,author}; books.push(b); res.status(201).json(b); });
app.put('/api/books/:id',(req,res)=>{ const b=books.find(x=>x.id===Number(req.params.id)); if(!b) return res.status(404).json({erro:'Livro não encontrado'}); const {title,author}=req.body; if(!title||!author) return res.status(400).json({erro:'title e author são obrigatórios'}); b.title=title; b.author=author; res.status(200).json(b); });
app.patch('/api/books/:id',(req,res)=>{ const b=books.find(x=>x.id===Number(req.params.id)); if(!b) return res.status(404).json({erro:'Livro não encontrado'}); if(req.body.title!==undefined) b.title=req.body.title; if(req.body.author!==undefined) b.author=req.body.author; res.status(200).json(b); });
app.delete('/api/books/:id',(req,res)=>{ const i=books.findIndex(x=>x.id===Number(req.params.id)); if(i<0) return res.status(404).json({erro:'Livro não encontrado'}); const removido=books.splice(i,1)[0]; res.status(200).json({mensagem:'Livro removido',livro:removido}); });
app.listen(3000,()=>console.log('CRUD em http://localhost:3000'));
