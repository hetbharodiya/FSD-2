const fs=require("fs")
//sync
fs.unlinkSync("a3.txt");
//async
fs.unlink("a2.txt",(err)=>{
    if(err)
        console.log("can not delete file "+ err)
    console.log("file deleted")
})