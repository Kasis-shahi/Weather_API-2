const url ="https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m";


const fuck=document.querySelector("#hey");

const ass =async ()=>{
const response= await fetch(url);
const data= await response.json();
console.log(data);

}

fuck.addEventListener("click",()=>{
    ass();
    

})
