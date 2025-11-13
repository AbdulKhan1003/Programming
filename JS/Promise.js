// let promise=new Promise((resolve,reject)=>{
//    console.log("This is a promise")
//    resolve("Promise Resolved");
//    reject("PRomise Rejected");
// });

// function getData(dataID, getNextData){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//         console.log(dataID)
//         resolve("Success")
//         if(getNextData){
//             getNextData()
//         }
//     }, 3000);
// });
// }

// const getPromise=()=>{
//     return new Promise((resolve,reject) => {
//         console.log("This is a promise")
//         resolve("Promise Resolved");
//         reject("PRomise Rejected"); 
//     })
// };

//resolve will be result/res below 
//reject will be err

// let promise=getPromise();
// promise.then((res)=>{
//     console.log("Promise Fulfilled", res);
// });

// promise.catch((err)=>{
//     console.log("Promise Broken",err)
// });

                            // PRomise Chains 

function async1(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve("Success");
            reject("Failed");
        }, 3000);
    })
}
function async2(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve("Success");
            reject("Failed");
        }, 3000);
    })
}
// console.log("Fetching Data 1");
// let p1=async1();
// p1.then((res)=>{
//     console.log("Congrats",res)
//     console.log("Fetching Data 2");
// let p2=async2()
// p2.then((res)=>{
//     console.log("Congrats",res)
// })
// });

                    // if p1=async1() then why use p1 and p2 

                    // console.log("Fetching Data 1...");
// async1().then((res)=>{
//     console.log("Congrats",res)
//     console.log("Fetching Data 2...");
// async2().then((res)=>{
//     console.log("Congrats",res)
// })
// });

                        // Using callback hell fn for promise chain 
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
// console.log("Fetching Data1");
// getData(1).then((res)=>{
//     console.log(res)
//     console.log("Fetching Data2");
//     getData(2).then((res)=>{
//         console.log(res)
//         console.log("Fetching Data3");
//         getData(3).then((res)=>{
//             console.log(res)
//         })
//     })
// })

console.log("Fetching Data 1...");
getData(1)
.then((res)=>{
    console.log("Fetching Data 2...");
   return getData(2);
})
.then((res)=>{
    console.log("Fetching Data 3...");
   return getData(3);
})
.then((res)=>{
console.log(res);
})