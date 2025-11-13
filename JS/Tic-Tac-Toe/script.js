let para=document.querySelector("p");
let newBtn=document.querySelector("#new-btn");
let resetBtn=document.querySelector("#reset-btn");
let boxes=document.querySelectorAll(".box");
let msg=document.querySelector(".msg-cont")
let turnO=true;
let count=0;
const winPattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [1,4,7],
    [2,5,8],
    [0,3,6],
    [2,4,6],
    [0,4,8],
];

const resetGame=()=>{
    turnO=true;
    enabledBoxes();
    msg.classList.add("hide");
}

disabledBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
enabledBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};


boxes.forEach((box)=>{
    box.addEventListener("click", ()=>{
        if (turnO) {
            box.style.color="black";
            box.innerText = "O";
            turnO = false;
            count++;
        } else {
            box.innerText = "X";
            turnO = true;
            count++;
        }
        box.disabled=true;
        checkWinner();
});
});


const checkWinner=()=>{
  for(let pattern of winPattern){
      let Val1=boxes[pattern[0]].innerText;
      let Val2=boxes[pattern[1]].innerText;
      let Val3=boxes[pattern[2]].innerText;
    if(Val1!="" && Val2!="" && Val3!=""){
            if(Val1===Val2  && Val2===Val3){
                msg.classList.remove("hide"); 
                para.innerText=`Congratulations on ${Val1}  for the win`;
        }
        if(count==9){
            msg.classList.remove("hide"); 
                para.innerText=`It's a draww`;
        }
    }
}
};

newBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);