doubleclick=()=>{
    console.log("Click 2 times");
}
// mouseover=()=>{
//     console.log("Mouse is inside the circle")
// }
// mouseout=()=>{
//     console.log("Mouse is outside the circle")
// }
// let h3 = document.createElement("h3");
// h3.innerText = "Heading";

// let box = document.querySelector(".box");
// box.before(h3);

// box.addEventListener("mouseover", () => {
//     h3.innerText="Mouse is inside the circle";
// });
    
// box.addEventListener("mouseout", () => {
//     h3.innerText="Mouse is outside the circle";
// });


// let createBtn=document.createElement("button");
// createBtn.innerText="Click me twice!";
// document.body.prepend(createBtn);

let currentMode="light";

let dark=document.getElementById("dark-mode");
dark.addEventListener("click",()=>{
   if(currentMode==="light"){
    currentMode="dark";
    document.body.style.backgroundColor="black";
    document.body.style.color="white";
   }
   else{
    currentMode="light";
    document.body.style.backgroundColor="white";
    document.body.style.color="black";
   }
console.log(currentMode)

})
