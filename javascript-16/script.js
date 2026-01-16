let angka1, angka2, operatorLogika, hasilLogika;

document.getElementById('buttonHitung').onclick = function () {

    // input
    angka1 = document.getElementById('angka1').value;
    angka2 = document.getElementById('angka2').value;
    operatorLogika = document.getElementById('operatorLogika').value;

    // ubah ke boolean
    let kondisi1 = Boolean(Number(angka1));
    let kondisi2 = Boolean(Number(angka2));

    // operasi logika
    if (operatorLogika === "&&") {
        hasilLogika = kondisi1 && kondisi2;
    } else if (operatorLogika === "||") {
        hasilLogika = kondisi1 || kondisi2;
    } else {
        hasilLogika = "Pilih operator!";
    }

    // output
    document.getElementById("hasilLogika").textContent = hasilLogika;
};