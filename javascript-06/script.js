let datastring = "datastring";
console.log(datastring);

//1. escaping string (\'\,\", \ \, \n, \t, \r, \b, \f)
let data1 = 'Floe berkata \t"Mie Ayam enakk"';
console.log(data1);

let data2 = "Hae berkata \"Seblak juga enak\"";
console.log(data2);

let data3 = "Sei berjalan-jalan di tepi pantai, \ntenang";
console.log(data3);

//2. String literal
let namaDepan = "Sei";
let namaBelakang = "lune";
let umur = 14;
let namaLengkap = umur + " "+ namaDepan +" "+ namaBelakang;
console.log(namaLengkap);

//lebih elehean agar tidak error
let biodata = `${namaDepan} ${namaBelakang} umur saya ${umur} tahun.`;
console.log(biodata);