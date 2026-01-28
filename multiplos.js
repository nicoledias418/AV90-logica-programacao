let [A, B] = lines.shift().trim().split(/\s+/).map(Number);

if (A % B === 0 || B % A === 0) {
    console.log("Sao Multiplos");
} else {
    console.log("Nao sao Multiplos");
}