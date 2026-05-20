let nilai = 75;
let hasil = "";

if (nilai >= 80 && nilai <= 100) {
    hasil = "Grade A - Lulus";
} else if (nilai >= 70 && nilai <= 79) {
    hasil = "Grade B - Lulus";
} else {
    hasil = "Grade C - Tidak Lulus";
}

document.getElementById("hasil").innerHTML = hasil;

console.log(hasil);