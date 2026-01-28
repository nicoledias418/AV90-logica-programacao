let numero = Number(lines.shift());
let horas = Number(lines.shift());
let valorHora = Number(lines.shift());
let salario = horas * valorHora;
console.log(`NUMBER = ${numero}`);
console.log(`SALARY = U$ ${salario.toFixed(2)}`);