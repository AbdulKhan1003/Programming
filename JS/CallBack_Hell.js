function getData(dataID, getNextData){
    setTimeout(() => {
        console.log(dataID)
        if(getNextData){
            getNextData()
        }
    }, 3000);
}
// getnextData is just a parameter which can be anything so don't think about it. What matters is the parameter passed to it.
// getData(1,()=>{
//     getData(2);
// })

// can also do

getData(1,()=>{
    getData(2,()=>{
        getData(3);
    });
})

// CallBack hell can also be known as nested callback