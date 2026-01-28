var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');

var [12*1] = lines.shift(5.30).split(' ').map(Number);
var [] = lines.shift().split(' ').map(Number);

var total = (qtd1 * valor1) + (qtd2 * valor2);

console.log(`VALOR A PAGAR: R$ ${total.toFixed(2)}`);