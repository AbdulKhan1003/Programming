const URL="https://api.thecatapi.com/v1/images/search";
let btn=document.querySelector("button");
let factpara=document.querySelector("#fact");
let a=document.createElement("a");

const getURL= async ()=>{
    console.log("Fetching Data...")
    let responce= await fetch(URL);
    console.log(responce);  //non readable format
    // console.log(responce.status);
    // console.log(responce.url);
    let data= await responce.json();  // so that it shows only when data is properly loadeds
    console.log(data[0] ); //readable format
    console.log(data[0].id); //info inside data
    factpara.innerText=data[0].url;
    a.href=data[0].url;
    a.textContent = "Cat Image Link";
}
factpara.insertAdjacentElement('afterend', a);  

btn.addEventListener("click",getURL);
