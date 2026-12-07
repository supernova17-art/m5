const express=require('express'); const bcrypt=require('bcryptjs'); const app=express(); app.use(express.json());
const users=[];
function erro(res,status,msg){return res.status(status).json({erro:msg});}
app.post('/api/auth/register',(req,res)=>{const {username,email,password}=req.body||{}; if(!username||!email||!password)return erro(res,400,'username, email e password são obrigatórios'); if(!/^\S+@\S+\.\S+$/.test(email))return erro(res,400,'Email inválido'); if(password.length<8)return erro(res,400,'Password deve ter pelo menos 8 caracteres'); if(users.some(u=>u.email===email||u.username===username))return erro(res,409,'Utilizador já registado'); const user={id:users.length+1,username,email,passwordHash:bcrypt.hashSync(password,10)}; users.push(user); res.status(201).json({mensagem:'Registo concluído',user:{id:user.id,username,email}});});
app.post('/api/auth/login',(req,res)=>{const {email,password}=req.body||{}; if(!email||!password)return erro(res,400,'Email e password são obrigatórios'); const user=users.find(u=>u.email===email); if(!user||!bcrypt.compareSync(password,user.passwordHash))return erro(res,401,'Credenciais inválidas'); res.status(200).json({mensagem:'Login efetuado',user:{id:user.id,username:user.username,email:user.email}});});
app.use((req,res)=>erro(res,404,'Rota não encontrada'));
app.listen(3000,()=>console.log('Auth API em http://localhost:3000'));
