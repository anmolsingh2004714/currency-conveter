const BASE_URL =  "https://api.exchangerate-api.com/v4/latest/USD";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");


   
    for (let select of dropdowns){
    for(currcode in countryList){
       let newoption = document.createElement("option");
        newoption.innerHTML = currcode;
        newoption.value = currcode;
         if (select.name === "form"&& currcode === "USD"){
            newoption.selected="selected";
        }
        else if (select.name === "to"&& currcode === "INR"){
            newoption.selected="selected";
        }
     select.append(newoption);
  };
          select.addEventListener("change",(evt)=>{
        updateflag(evt.target);
        });
   
}
     const updateflag = (element)=>{
    let currcode=element.value;
    let countryCode=countryList[currcode];
    let newsrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src=newsrc;
};
   btn.addEventListener("click", async (evt) => {
    evt.preventDefault();

    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;

    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }

    const URL = `https://api.exchangerate-api.com/v4/latest/${fromCurr.value}`;

    let response = await fetch(URL);
    let data = await response.json();
    let rate = data.rates[toCurr.value];
    let finalAmount = amtVal * rate;

    msg.innerHTML = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
});