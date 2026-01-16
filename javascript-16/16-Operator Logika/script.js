let boolean1, operatorLogika, boolean2, hasilOperatorLogika;
document.getElementById('buttonLogika').onclick = function(){
    //input
   boolean1 = document.getElementById('boolean1').value;
   boolean2 = document.getElementById('boolean2').valueAsNumber;
   operatorLogika= document.getElementById('opretaorLogika').value;
  
   //operasi
   hasilOperatorLogika = eval(boolean1 + operatorLogika + boolean2);

   //output
   document.getElementById("hasilOperatorLogika").textContent = hasilOperatorLogika
};