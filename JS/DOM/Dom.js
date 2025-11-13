// let heading=document.querySelector("h2");
// heading.append(" from Abdul Khan");

// let box1=document.getElementById("box-1").innerText="This is the first box"
// let box2=document.getElementById("box-2").innerText="This is the second box"
// let box3=document.getElementById("box-3").innerText="This is the third box"

                                    // OR 
// let divs=document.querySelectorAll(".box");
// divs[0].innerHTML="1.This is the first box";
// divs[1].innerHTML="2.This is the second box";
// divs[2].innerHTML="3.This is the third box";
                                    // OR 
let divs=document.querySelectorAll(".box");
let index=1;
for(let div of divs){
    div.innerText=`Unique value ${index}`;
    index++;
}


// Controlling CSS from js 
// let heading=document.querySelector("h2");
// heading.style.backgroundColor="springgreen";
// heading.style.border="2px solid red";

// let createBtn=document.createElement("button");
// createBtn.innerText="Click me!";
// Box_9=document.querySelector("#box-9");
// // Box_9.append(createBtn);
// // Box_9.prepend(createBtn);
// // Box_9.before(createBtn);
// Box_9.after(createBtn);

// TopHeading=document.createElement("h1");
// TopHeading.innerText="Top Heading";

// document.querySelector("body").prepend(TopHeading);

// let removeBtn=document.querySelector("#box-9");
// removeBtn.remove();

// let ul=document.querySelector("ul");

// let li=document.createElement("li")
// ul.appendChild(li);
// li.innerHTML=("this is li no-5")

// let ul=document.querySelector("ul");
// let li=document.getElementById("li-2")
// ul.removeChild(li);

// let button=document.createElement("button");
// button.style.backgroundColor="red";
// button.style.color="white";
// button.innerText="Click me!";
// button.style.height="50px";
// button.style.width="80px";
// document.body.prepend(button);

// p.getAttribute("class")
// p.setAttribute("class","newClass");
// This overrides the class so we use something called ClassList 
let p=document.querySelector(".para");
p.classList.add("newClass");

