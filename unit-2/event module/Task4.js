//create a folder abc if it is not exits
// create a file xyz.txt in it with some data append data and print in console data appended
// read content of file and write on console. 
// delete file and folder and print all operations successfull
//use async methods but use events module to execute them in same or in order 
const EventEmitter=require("events");
const ee=new EventEmitter()
const fs=require("fs");

ee.on("fol",()=>{
    if(!fs.exists("abc",(err)=>{})){
        fs.mkdir("abc",(err)=>{
            if(!err){
                ee.emit("file")
            }
        })
    }
})
ee.on("file",()=>{
    fs.writeFile("abc/xyz.txt","Some data",(err)=>{
        if(!err)
            ee.emit("afile");
    });
});

ee.on("afile",()=>{
    fs.appendFile("abc/xyz.txt","some more data",(err)=>{
        if(!err){
            console.log("append successful");
            ee.emit("rfile");
        }
    });
});

ee.on("rfile",()=>{
    fs.readFile("abc/xyz.txt","utf-8",(err,data)=>{
        if(!err){
            console.log(data);
            ee.emit("dfol");
        }
    });
});

ee.on("dfol",()=>{
    fs.rm("abc",{"recursive":true},(err)=>{
        console.log("All run successfully")
    });
});

ee.emit("fol")
