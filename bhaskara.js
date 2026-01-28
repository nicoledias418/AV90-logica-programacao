

const [A, B, C] = lines.shift().split(" ").map(Number);

const delta = Math.pow(B, 2) - 4 * A * C;

if (A === 0 || delta < 0) {
  console.log("Impossivel calcular");
} else {
  const r1 = (-B + Math.sqrt(delta)) / (2 * A);
  const r2 = (-B - Math.sqrt(delta)) / (2 * A);

  console.log(`R1 = ${r1.toFixed(5)}`);
  console.log(`R2 = ${r2.toFixed(5)}`);
}
