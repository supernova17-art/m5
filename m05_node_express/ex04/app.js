const http = require('http');
const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method === 'GET' && req.url === '/') { res.writeHead(200); res.end(JSON.stringify({ mensagem: 'Servidor Node HTTP ativo' })); }
  else if (req.method === 'GET' && req.url === '/api/info') { res.writeHead(200); res.end(JSON.stringify({ nome: 'Servidor de demonstração', tecnologia: 'Node.js HTTP' })); }
  else if (req.method === 'POST' && req.url === '/api/echo') {
    let body=''; req.on('data', chunk => body += chunk); req.on('end', () => {
      try { const dados = body ? JSON.parse(body) : {}; res.writeHead(200); res.end(JSON.stringify({ recebido: dados })); }
      catch { res.writeHead(400); res.end(JSON.stringify({ erro: 'JSON inválido' })); }
    });
  } else { res.writeHead(404); res.end(JSON.stringify({ erro: 'Rota não encontrada' })); }
});
server.listen(3000, () => console.log('Servidor HTTP em http://localhost:3000'));
