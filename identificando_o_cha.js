const input = require('fs').readFileSync('/dev/stdin', 'utf8');
const lines = input.split('\n');
const T = Number(lines[0]);
const respostas = lines[1].split(' ').map(Number);
let contador = 0;

for (let i = 0; i < respostas.length; i++) {
  if (respostas[i] === T) {
    contador++;
  }
}

console.log(contador);