function getAge(){
 const inputname=document.getElementById("userName");
 const inputage=document.getElementById("userAge");
 switch (parseInt (inputage.value)){                
     case  17 :{
         alert(inputname.value+ "eligible next year");
         break;
                   }
     case 16:{
         alert(inputname.value+ "eligible after 2 year");
         break;
     }  
     default :{
         if ((inputage.value>0) && (inputage.value<16)){
         alert(inputname.value+ "not eligible");
      
     }
     else if ((inputage.value>18) &&(inputage.value<120)) {
         alert(inputname.value+ "eligible");
         }
     else {
         alert(inputname.value + "invalid Age");
     }
     }
    
 }
}


