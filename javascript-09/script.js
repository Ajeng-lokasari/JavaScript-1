//numbers

let nilai = 10 //integer - nilai bilangan bulat
let nilai_float = 10.123; //float - nilai bilangan desimal
let nilai_big_int = 12345678901234567890n; //bigint
console.log(typeof nilai_big_int);

//menggunakan data gimana?

let angka = 5.678;
let angka_int = parseInt(angka); 
console.log(angka_int);

let angka_2 = 10.98;
let angka_2_float = (parseFloat(angka_2));
console.log(angka_2_float);

//merubah string
let data = "10.76";
console.log(data);
console.log (parseInt(data));
console.log(parseFloat(data));

//contoh
let pendapatan = "1000";
let pajak = 1200;
let bayar = parseInt(pendapatan) + pajak;
console.log(bayar);
