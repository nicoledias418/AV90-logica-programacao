let conta = 0;
for (let i = 0; i < 6; i++) {
    let valor = Number(lines.shift());
    if (valor > 0) {
        conta++;
    }
}
console.log(`${conta} valores positivos`);