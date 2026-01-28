let N = parseInt(input);
console.log(N);
let notas = [100, 50, 20, 10, 5, 2, 1];

for (let i = 0; i < notas.length; i++) {
  let quantidade = Math.floor(N / notas[i]);
  N = N % notas[i];
  console.log(`${quantidade} nota(s) de R$ ${notas[i]},00`);
}