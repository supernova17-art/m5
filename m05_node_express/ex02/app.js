const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'dados.txt');
const [acao, ...args] = process.argv.slice(2);

function ajuda() {
  console.log('Comandos: read | write <texto> | update <texto> | delete');
}
try {
  switch (acao) {
    case 'read':
      console.log(fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : 'Ficheiro ainda não existe.');
      break;
    case 'write':
      if (!args.length) throw new Error('Indica o texto a escrever.');
      fs.writeFileSync(file, args.join(' '), 'utf8');
      console.log('Ficheiro escrito.');
      break;
    case 'update':
      if (!fs.existsSync(file)) throw new Error('Cria primeiro o ficheiro com write.');
      if (!args.length) throw new Error('Indica o texto a acrescentar.');
      fs.appendFileSync(file, '\n' + args.join(' '), 'utf8');
      console.log('Ficheiro atualizado.');
      break;
    case 'delete':
      if (!fs.existsSync(file)) throw new Error('Ficheiro não existe.');
      fs.unlinkSync(file); console.log('Ficheiro eliminado.');
      break;
    default: ajuda();
  }
} catch (erro) { console.error('Erro:', erro.message); process.exitCode = 1; }
