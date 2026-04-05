const fs=require("fs");
//sync
fs.writeFileSync("a2.txt","Hello universe \n Good morning!","utf-8")// if file is available then write in this file and otherwise this will create a new file
fs.appendFileSync("a2.txt","I am adding text");

//async
fs.writeFile("a4.txt","This is some data",(err)=>{
    if(err)
        console.log("can not write"+err);
    console.log("write success");
});

fs.appendFile("a4.txt","\nsome other data",(err)=>{
    if(err)
        console.log("can not append "+ err);
    console.log("append success")
})

var data=fs.readFile("a4.txt","utf-8",(err,data)=>{
    if(err)
        console.log("can not read"+err);
    console.log(data)
    console.log("Read succeesfully");
})