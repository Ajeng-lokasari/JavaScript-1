

let nama = "ucup"; 

if (nama === "otong"){
    console.log("hai otong");
} 
else if(nama === "ucup"){
    console.log("hai ucup");
} 
else {
    console.log("kamu bukan siapa-siapa")
}

switch(nama){
    case "otong":
        console.log("switch case otong");
        break;
    case "ucup":
        console.log("switch case ucup");
        break;
    default:
        console.log("switch case nobody")     
}