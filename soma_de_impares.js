let x = Number(lines.shift());
let y = Number(lines.shift());
let soma = 0;
if (x > y) {
  let temp = x;
  x = y;
  y = temp;
}
for (let i = x + 1; i < y; i++) {
  if (i % 2 !== 0) {
    soma += i;
  }
}
console.log(soma);