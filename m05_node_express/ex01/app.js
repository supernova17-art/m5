const nome = process.argv[2];
const comando = process.argv[3];

if (!nome) {
  console.log('Utilização: node app.js <nome> [comando]');
  process.exit(1);
}

if (comando === 'saudar') {
  console.log(`Olá, ${nome}!`);
} else if (comando === 'info') {
  console.log(`O teu nome é ${nome}. Programa executado com Node.js.`);
} else {
  console.log(`Bem-vindo, ${nome}!`);
}
