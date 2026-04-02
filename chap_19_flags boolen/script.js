// chapter nomber 19
// flags booleans Array.length  

const cleanesCity=["peshawar","islamabad","mardan","lahore","faisalabad"];
const cityToCheack=prompt("please enter your cityName");

let cityMili=false;

for (let cityIndex=0;cityIndex<cleanesCity.length;cityIndex++){
    if(cityToCheack===cleanesCity[cityIndex]){
        cityMili=true;
        break;
        console.log("han g city mill giae");
    }
    else{
        console.log("city nahi maili");
    }
    console.log(cityIndex);
}
if(cityMili){
    alert("one of the clean city");
}
else{
alert("it is not on the list");
}