//operasi string

//1. Char at
let dataString = "abcde";
let dataChar0 = dataString.charAt(0); 
console.log(`character index ke 0: ${dataChar0}`);
let dataChar1 = dataString.charAt(1); 
console.log(`character index ke 1: ${dataChar1}`);
let dataChar2 = dataString.charAt(2);
console.log(`character index ke 2: ${dataChar2}`);
let dataChar3 = dataString.charAt(3);
console.log(`character index ke 3: ${dataChar3}`);
let dataChar4 = dataString.charAt(4);
console.log(`character index ke 4: ${dataChar4}`);
let dataChar5 = dataString.charAt(5);
console.log(`character index ke 5: ${dataChar5}`); //tidak ada data, maka kosong

//2. Menyambung string
let namaDepan = "Diedrich ";
let namaBelakang = "Burner";
let namaLengkap = namaDepan.concat('',namaBelakang, ' si gila');
console.log(namaLengkap);

//3. Mengambil index (kemunculan pertama)
console.log(namaLengkap.indexOf('n'));
console.log(namaLengkap.indexOf('B'));
console.log(namaLengkap.indexOf('i'));
console.log(namaLengkap.indexOf('r'));

//4.substring
let namaLengkap_0_8 =namaLengkap.substring(0,8)
console.log(namaLengkap_0_8);
console.log(namaLengkap.substring(9,15));

//5. slice
console.log(namaLengkap.slice(0,8));
console.log(namaLengkap.slice(15,9)); //hasilnya kosong karena nilai akhir harus lebih besar dari nilai awal

//6. replace
namaLengkap = namaLengkap.replace('Diedrich Burner','Judas');
console.log(namaLengkap); 

//7. toUpperCase
console.log(namaLengkap.toUpperCase());
//8.toLowerCase
console.log(namaLengkap.toLowerCase());

//9. extract data number
let dataString2 = '10';
console.log(typeof dataString2);
let dataInteger = parseInt(dataString2);
console.log(dataInteger);
console.log(typeof dataInteger);

let dataString3 = '10.125';
console.log(typeof dataString3);
let datafloat = parseFloat(dataString3);
console.log(datafloat);
console.log(typeof datafloat);
