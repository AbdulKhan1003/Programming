// let inp = prompt("Enter a number");
// document.write(inp % 5 == 0 ? inp + " is a multiple of 5" : inp + " is not a multiple of 5");

// for(let i=0; i<=100; i=i+2){
//     document.write(" ",i)
// }


// let isCorrect = false;
// let random = Math.ceil(Math.random() * 100);
// console.log(random);
// do {
//     let num = prompt("Guess a number");

//     if (num < random) {
//         alert("Go higher");
//     } else if (num > random) {
//         alert("Go lower");
//     } else {
//         alert("Correct!");
//         isCorrect = true;
//     }

// } while (isCorrect === false);

// let fullName=prompt("Please Enter your full name")
// document.write(`@${fullName}`,fullName.length);
// console.log(`@${fullName}`,fullName.length);

// let marks=[85,97,44,76,60];
// let sum=0;
// for(i=0;i<marks.length;i++){
//   sum+=marks[i];
// }
// avg=sum/marks.length;
// console.log(`Sum: ${sum} and average: ${avg}`);

// let Iprice=[350,645,300,900,50];

// console.log("Price before 10% reducing is:")
// for(val of Iprice){
//     console.log(val)
// }

// console.log("Price after 10% reducing is:")
// for(val of Iprice){
//     val=val-val/10;
//     console.log(val)
// }

// let heroes=["thor","ironman","captainAmerica"];
// let heroesDC=["Batman","Superman"];
// let heroesPak=["Imran Khan","Babar Azam","YS"];
// heroes.push("falcon");
// let pop=heroes.pop();
// console.log("popped ",pop);

// let allHeroes=heroes.concat(heroesDC,heroesPak);
// console.log(allHeroes);
// allHeroes.unshift("Quaid-e-Azam");
// console.log(allHeroes);
// let shift=allHeroes.shift();
// console.log("Shifted",shift)
// Shits pops sharting index and unshift adds to starting index 

// let arr=[0,1,2,3,4,5];
// arr.splice(2,2,6,7);
// console.log(arr)
// index[2] pr jaa kr 2 replace kiye with 6 and 7


// arr.splice(3,1,7);
// console.log(arr)
// 3 pe jaa kr 1 replace kiya with 70

// arr.splice(3,0,8);
// console.log(arr)
// 3 pr jaa kr add kiya with 8 and delete 0 elements 

// let companies=["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"];
// companies.shift();
// companies.splice(1,1,"Ola");
// companies.push("Amazon");
// console.log(companies);

// function vowels(val){
//     let counter=0;
//  for(element of val){
//     if(element=="a" ||element=="e" ||element=="i" ||element=="o" ||element=="u"){
//         counter+=1
//     }
// }   
// console.log("no of vowels in",val," are",counter);
// }
// console.log(vowels("HelloWorld"));

// const vowels = (val) =>{
//     let count=0;
//     for(const e of val){
//         if(e=="a" ||e=="e" ||e=="i" ||e=="o" || e=="u"){
//         count++;
//         }
//     }
//     console.log(`no of vowels in ${val} are ${count}`);
// }
// vowels("HelloWorld");

// let arr=[1,2,3,4,5,6,7];
// arr.forEach((arr)=>{
//     console.log(arr*arr);
// });
// for each does create a new array but map does 

// let arr=[1,2,3,4,5,6,7];
// let newarr=arr.map((arr)=>{
//     return arr*arr;
// });
// console.log(newarr);
// console.log(typeof(newarr))
// map and foreach only return true and false while

// filter only return values which satisfy the condition
// let arr=[1,2,3,4,5,6,7];
// let newarr=arr.filter((arr)=>{
//     return arr%2==0;
// });
// console.log(newarr);

// for reduce, result is 1st index and current is next and they keep on iterating
// let arr=[1,2,3,4,5,6,7];
// let newarr=arr.reduce((result,current)=>{
//     return result+current;
// });
// console.log(newarr);

// for highest num 
// let arr=[1,2,3,4,5,6,7];
// let newarr=arr.reduce((result,current)=>{
//     return result >current?result:current;
// });
// console.log(newarr);

// fot lowest num
// let arr=[1,2,3,4,5,6,7];
// let newarr=arr.reduce((result,current)=>{
//     return result < current?result:current;
// });
// console.log(newarr);

let marks=[78,84,63,56,99,34];
let newmarks=marks.filter((val)=>{
    return val>70;
})
console.log(newmarks);

let n=prompt("Enter a number");
let arr=[];
for(i=1;i<=n;i++){
    arr.push(i);
}
console.log(arr);
let arrSum=arr.reduce((prev,current)=>{
     return prev+current
})
let arrMul=arr.reduce((prev,current)=>{
    return prev*current
})

console.log(`Sum of 1 to ${n} is ${arrSum}`);
console.log(`Multiple of 1 to ${n} is ${arrMul}`);