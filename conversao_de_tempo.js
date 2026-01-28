let N = Number(input);
let horas = Math.floor(N / 3600);
let minutos = Math.floor((N % 3600) / 60);
let segundos = N % 60;
console.log(`${horas}:${minutos}:${segundos}`);