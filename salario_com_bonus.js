let nome = lines.shift();
let salarioFixo = Number(lines.shift());
let totalVendas = Number(lines.shift());
let comissao = totalVendas * 0.15;
let totalReceber = salarioFixo + comissao;
console.log(`TOTAL = R$ ${totalReceber.toFixed(2)}`);