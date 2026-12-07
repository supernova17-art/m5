const express=require('express'); const app=express(); app.use(express.json());
// Logging de pedidos
app.use((req,res,next)=>{ console.log(`${new Date().toISOString()} ${req.method} ${req.url}`); next(); });
// Autenticação simulada por cabeçalho
function auth(req,res,next){ if(req.headers['x-api-key']!=='demo123') return res.status(401).json({erro:'Não autorizado'}); next(); }
// Validação simples do corpo
function validar(req,res,next){ if(!req.body || typeof req.body.nome!=='string' || !req.body.nome.trim()) return res.status(400).json({erro:'Campo nome é obrigatório'}); next(); }
app.get('/',(req,res)=>res.json({mensagem:'Middleware demo'}));
app.post('/api/privado',auth,validar,(req,res)=>res.status(200).json({mensagem:'Pedido validado',nome:req.body.nome}));
app.listen(3000,()=>console.log('Middleware API em http://localhost:3000'));
