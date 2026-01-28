let positivos = 0;
let soma = 0;
for (let i = 0; i < 6; i++) {
  let numero = Number(lines.shift());
  if (numero > 0) {
    positivos++;
    soma += numero;
  }
}
console.log(`${positivos} valores positivos`);
console.log((soma / positivos).toFixed(1));