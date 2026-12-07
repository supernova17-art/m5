const express=require('express'); const mysql=require('mysql2/promise');
const app=express(); app.use(express.json());
const pool=mysql.createPool({host:process.env.DB_HOST||'localhost',user:process.env.DB_USER||'root',password:process.env.DB_PASSWORD||'',database:process.env.DB_NAME||'biblioteca',waitForConnections:true,connectionLimit:10,queueLimit:0});
app.get('/api/books',async(req,res)=>{try{const [rows]=await pool.execute('SELECT books.id, books.title, authors.name AS author, categories.name AS category FROM books JOIN authors ON books.author_id=authors.id JOIN categories ON books.category_id=categories.id');res.status(200).json(rows);}catch(e){console.error(e.message);res.status(500).json({erro:'Erro ao consultar livros'});}});
app.get('/api/books/:id',async(req,res)=>{try{const [rows]=await pool.execute('SELECT id,title,author_id,category_id,publication_year FROM books WHERE id=?',[req.params.id]);if(!rows.length)return res.status(404).json({erro:'Livro não encontrado'});res.json(rows[0]);}catch(e){console.error(e.message);res.status(500).json({erro:'Erro na consulta'});}});
app.listen(3000,()=>console.log('API SQL em http://localhost:3000'));
process.on('SIGINT',async()=>{await pool.end();process.exit(0)});
