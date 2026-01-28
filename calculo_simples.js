let [codigo1, numeroPecas1, valorUnitario1] = lines.shift().split(" ").map(Number);
let [codigo2, numeroPecas2, valorUnitario2] = lines.shift().split(" ").map(Number);

let totalAPagar = (numeroPecas1 * valorUnitario1) + (numeroPecas2 * valorUnitario2);

console.log(`VALOR A PAGAR: R$ ${totalAPagar.toFixed(2)}`);