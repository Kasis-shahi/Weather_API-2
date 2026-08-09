

let input=document.querySelector("#cityInput");
const btn=document.querySelector("#btn");
const temp=document.querySelector("#temp");

//todo for new city, this api will give latitude and longitude based on city

async function getCoordinates(city) {
  const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);

  const data2 = await response.json();
// console.log (data2);

//todo hamilai duitai chaiyeko cha so

const { latitude, longitude } = data2.results[0]; 

return {latitude,longitude};

 
  }

//todo for getting temperature based on lati and longi

//todo this works on the basis on latitude


const know = async (latitude,longitude)=>{
const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m`);
const data = await response.json();

// console.log(data);
// todo returning 
return data; 
};

//todo after 


btn.addEventListener("click",async(e)=>{
e.preventDefault();

let values=document.querySelector("#cityInput").value;

const city = input.value;
input.value="";
const { latitude, longitude } = await getCoordinates(city); // cause latitude and longitude ma value return vako le, we can name anything

 const data = await know( latitude,longitude);// can give any name other than data too





temp.textContent= data.hourly.temperature_2m[0];

});





































// const fuck=document.querySelector("#hey");

// const ass =async ()=>{
// const response= await fetch(url);
// const data= await response.json();
// console.log(data);

// }

// fuck.addEventListener("click",()=>{
//     ass();
    

// })
