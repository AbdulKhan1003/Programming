let userScore=0;
let compScore=0;
let msg=document.querySelector("#msg");
let uScore=document.querySelector("#user-score")
let cScore=document.querySelector("#comp-score")

const choices=document.querySelectorAll(".choice");

const CompChoice=()=>{
    let choiceArr=["rock","paper","scissors"]
    return choiceArr[Math.floor(Math.random()*3)];
} 

const userWin=(userChoice,compChoice)=>{
msg.innerText=`You win. ${userChoice} beats ${compChoice} `;
msg.classList.remove("bg-light");
msg.classList.remove("bg-danger");
msg.classList.add("bg-success");
userScore++;
uScore.innerText=userScore;

}
const compWin=(userChoice,compChoice)=>{
    msg.innerText=`You lose. ${compChoice} beats ${userChoice} `;
    msg.classList.remove("bg-light");
    msg.classList.remove("bg-success");
msg.classList.add("bg-danger");
compScore++;
cScore.innerText=compScore;
}

const playGame=(userChoice)=>{
    let compChoice= CompChoice()
    if(userChoice==compChoice){
        msg.innerText=`Its a Drawww`;
        msg.classList.add("bg-light");
    }
    //same choice cancelled here so comp can only proceed with 2 choices. for 2 choices, ternary operator used
    else if(userChoice=="rock"){
       compChoice != "paper"?userWin(userChoice,compChoice):compWin(userChoice,compChoice)    
    }
    else if(userChoice=="paper"){
        compChoice != "scissors"?userWin(userChoice,compChoice):compWin(userChoice,compChoice)  
      }
      else{
        compChoice != "rock"?userWin(userChoice,compChoice):compWin(userChoice,compChoice)  
      }

}

for(let choice of choices){
    choice.addEventListener("click",()=>{
        const userChoice= choice.getAttribute("id");
        playGame(userChoice);
        })
        
}


