let n = Number(lines.shift());
for (let i = 0; i < n; i++) {
  let x = Number(lines.shift());
    if (x === 0) {
      console.log("NULL");
    } else if (x % 2 === 0) {
        if (x > 0) {
            console.log("EVEN POSITIVE");
        } else {
            console.log("EVEN NEGATIVE");
        }
    } else {
        if (x > 0) {
            console.log("ODD POSITIVE");
        } else {
            console.log("ODD NEGATIVE");
        }
    }
}