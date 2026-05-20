function cek50(a, b) {
    return (a == 50 || b == 50 || a + b == 50);
}

let hasil =
    cek50(50, 50) + "<br>" +
    cek50(20, 30) + "<br>" +
    cek50(10, 20) + "<br>" +
    cek50(50, 10);

document.getElementById("hasil").innerHTML = hasil;

console.log(cek50(50, 50));
console.log(cek50(20, 30));
console.log(cek50(10, 20));
console.log(cek50(50, 10));