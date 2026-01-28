let pares = 0;
for (let i = 0; i < 5; i++) {
  let numero = Number(lines.shift());
  if (numero % 2 === 0) {
    pares++;
  }
}
console.log(`${pares} valores pares`);