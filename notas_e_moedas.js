let valor = parseFloat(lines.shift());

console.log("NOTAS:");


const notas = [100, 50, 20, 10, 5, 2];


for (const nota of notas) {
  const quantidade = Math.floor(valor / nota);
  console.log(`${quantidade} nota(s) de R$ ${nota.toFixed(2)}`);
  valor %= nota;
}

console.log("MOEDAS:");
const moedasEmCentavos = [100, 50, 25, 10, 5, 1];

for (const moeda of moedasEmCentavos) {
  const quantidade = Math.floor(valorEmCentavos / moeda);
  console.log(`${quantidade} moeda(s) de R$ ${(moeda / 100).toFixed(2)}`);
  valorEmCentavos %= moeda;
}
