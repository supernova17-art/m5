const express = require('express');
const app = express();
app.use(express.json());
app.get('/', (req,res) => res.status(200).json({ mensagem: 'API Express ativa' }));
app.get('/health', (req,res) => res.status(200).json({ status: 'ok' }));
app.get('/api/info', (req,res) => res.status(200).json({ tecnologia: 'Express', versao: 1 }));
app.use((req,res) => res.status(404).json({ erro: 'Rota não encontrada' }));
app.listen(3000, () => console.log('Express em http://localhost:3000'));
