//ini komen jadi bebas

//1. variabel dengan let
let nama="love";

//tampilan hasil
console.log(nama);

//ubah variabel nama
nama= "heart";
console.log(nama);

//2. variabel dengan var
var NamaDepan="Amore";
console.log(NamaDepan);
NamaDepan="Tsuki";
console.log(NamaDepan);

//kelakuan variabel let, sesuai, yang di luar kurung kurawal itu yang muncul sama yang dalem kurung itu yang muncul, jadi ada dua beda-beda
let namaBelakang="Valdos";
{
    let namaBelakang="Alfred";
    console.log(namaBelakang);
}
console.log(namaBelakang);

//kelakuan varibel var, global, yang muncul yang paling baru yang awal ga di anggap
var namaTengah="Diedrich";
{
    var namaTengah="Kristal";
    console.log(namaTengah);
}
console.log(namaTengah);

//kasus khusus tanpa keyword akan jadi var
Flower="Rose";
{
    Flower="Lily";
    console.log(Flower);
}
console.log(Flower);

// 3. const
const Genre = "Romance";
console.log(Genre);
//Genre = "Action"; //error karena const tidak bisa di ubah