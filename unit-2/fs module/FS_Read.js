const fs=require("fs")
// Synch
console.log("start")
var data=fs.readFileSync("a1.txt","utf-8");
// console.log(data.toString()); this can also work if we not want to write utf-8  encoding
console.log(data)
console.log("End")
console.log("-----------------------------------------")
console.log("-----------------------------------------")
console.log("-----------------------------------------")
console.log("-----------------------------------------")

// Async
console.log("start")
var data1=fs.readFile("a1.txt","utf-8",(err,data1)=>{
    if(err)
        console.log("can not read"+ err)
    console.log(data1);
    console.log("Read successful");

});
console.log("end");