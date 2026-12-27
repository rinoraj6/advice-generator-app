const URL = "https://api.adviceslip.com/advice";

let num = document.getElementById('num');
let adviceText = document.getElementById('advice-text');
const btnDice = document.getElementById('btn-dice');
let adviceCard = "";


async function adviceData() {
  let response = await fetch(URL);
  if (response.ok) {
    let data = await response.json();
    // console.log(data);
    
    // console.log(data.slip.id);

    num.textContent = data.slip.id;
    adviceText.textContent = data.slip.advice;


  } else {
    console.log("HTTP ERROR!" + response.status);
  }
}

adviceData();

btnDice.addEventListener('click',adviceData);



