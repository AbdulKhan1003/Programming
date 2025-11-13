const countryList = {
    AUD: "AU",
    INR: "IN",
    PKR: "PK",
    USD: "US",
  };

const BASE_URL="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";
const dropdowns = document.querySelectorAll(".dropdown-menu select");
const btn=document.querySelector("form button");
const fromCurr = document.querySelector(".dropdown-menu-from select");
const toCurr = document.querySelector(".dropdown-menu-to select");
const msg = document.querySelector(".msg");




for (let select of dropdowns) {
    for (currCode in countryList) {
      let newOption = document.createElement("option");
      newOption.innerText = currCode;
      newOption.value = currCode;
      if (select.name === "from" && currCode === "USD") {
        newOption.selected = "selected";
      } else if (select.name === "to" && currCode === "PKR") {
        newOption.selected = "selected";
      }
      select.append(newOption);
    }
    select.addEventListener("change",(evt)=>{
    updateFlag(evt.target);
    });
}

    const updateExchangeRate=async()=>{
    let amount=document.querySelector("form input");
    let amountVal=amount.value;
    if(amountVal=="" && amountVal<1){
        amountVal=1;
        amount.value="1";
    }          

    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
    let responce=await fetch(URL);
    let data=await responce.json();
    let rate=data[toCurr.value.toLowerCase()];
    let finalAmt=amountVal*rate;
    msg.innerText=`${amountVal} ${fromCurr.value} = ${finalAmt} ${toCurr.value}`;
}

const updateFlag=(element)=>{
    let currCode=element.value;
    let countryCode=countryList[currCode];
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`
    let img= element.parentElement.querySelector("img");
    img.src=newSrc;
};

btn.addEventListener("click", (evt)=>{
    evt.preventDefault()
    updateExchangeRate();
})

window.addEventListener("load",()=>{
    updateExchangeRate();
})