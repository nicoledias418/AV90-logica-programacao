let N = Number(lines.shift());
for (let i = 2; i <= N; i += 2) {
  let quadrado = i * i;
  console.log(`${i}^2 = ${quadrado}`);
}