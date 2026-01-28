
let diasTotais = parseInt(lines.shift());

const anos = Math.floor(diasTotais / 365);
const meses = Math.floor((diasTotais % 365) / 30);
const dias = (diasTotais % 365) % 30;

console.log(`${anos} ano(s)`);
console.log(`${meses} mes(es)`);
console.log(`${dias} dia(s)`);