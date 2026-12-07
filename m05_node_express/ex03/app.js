const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'dados.json');
function carregar() { return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : []; }
function guardar(items) { fs.writeFileSync(file, JSON.stringify(items, null, 2), 'utf8'); }
const [acao, ...args] = process.argv.slice(2);
try {
 let items = carregar();
 switch (acao) {
  case 'add': {
   const nome = args.join(' ').trim(); if (!nome) throw new Error('Indica um nome.');
   const id = items.length ? Math.max(...items.map(x => x.id)) + 1 : 1;
   items.push({ id, nome }); guardar(items); console.log('Registo adicionado:', {id,nome}); break;
  }
  case 'list': console.table(items); break;
  case 'search': {
   const termo = args.join(' ').toLowerCase(); if (!termo) throw new Error('Indica um termo de pesquisa.');
   console.table(items.filter(x => x.nome.toLowerCase().includes(termo))); break;
  }
  case 'update': {
   const id = Number(args[0]), nome = args.slice(1).join(' ').trim();
   if (!Number.isInteger(id) || !nome) throw new Error('Uso: update <id> <novo nome>');
   const item = items.find(x => x.id === id); if (!item) throw new Error('ID não encontrado.');
   item.nome = nome; guardar(items); console.log('Registo atualizado.'); break;
  }
  case 'remove': {
   const id = Number(args[0]); if (!Number.isInteger(id)) throw new Error('Uso: remove <id>');
   const novo = items.filter(x => x.id !== id); if (novo.length === items.length) throw new Error('ID não encontrado.');
   guardar(novo); console.log('Registo removido.'); break;
  }
  default: console.log('Comandos: add <nome>, list, search <termo>, update <id> <nome>, remove <id>');
 }
} catch (e) { console.error('Erro:',e.message); process.exitCode=1; }
