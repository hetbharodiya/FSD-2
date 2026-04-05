// this is syncronous execution
console.log("Start")
for(let i=0;i<10;i++)
{
    console.log("waiting...");
}
    console.log("End");

// this is asyncronous code 
console.log("Start")
function f()
{
    for(let i=0;i<10;i++)
    {
        console.log("waiting...");
    }
}
setTimeout(f,3000)
{
    console.log("End")
}

//---------------mathod 2-------------

console.log("start")
setTimeout(()=>{
    for(let i=onabort;i<=10;i++)
    {
        console.log("waiting.....")
    }
},3000)
console.log("End")