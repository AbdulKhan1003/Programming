// function Weather(){
//   return new Promise((resolve,reject)=>{
//     setTimeout(() => {
//         console.log("Hi")
//     }, 4000);
//   })    
// }

// async function getWeather(){
//     await Weather();
//     await Weather();
//     //there will be a 4sec wait
// }

function getData(dataID, getNextData){
    return new Promise((resolve,reject)=>{
    setTimeout(() => {
        console.log(dataID);
        resolve("Success");
        if(getNextData){
            getNextData()
        }
    }, 3000);
})
}

// async function getAllData(){
//    console.log("Fetching Data1...")
//    await getData(1);
//    console.log("Fetching Data2...")
//    await getData(2);
//    console.log("Fetching Data3...")
//    await getData(3);
//    console.log("Fetching Data4...")
//    await getData(4);
//    console.log("Fetching Data5...")
//    await getData(5);
// }

//                      IIFE/ my most liked func 

( async function(){
   console.log("Fetching Data1...")
   await getData(1);
   console.log("Fetching Data2...")
   await getData(2);
   console.log("Fetching Data3...")
   await getData(3);
   console.log("Fetching Data4...")
   await getData(4);
   console.log("Fetching Data5...")
   await getData(5);
})();