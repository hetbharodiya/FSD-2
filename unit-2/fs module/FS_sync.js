const fs=require("fs")
// create folder
fs.mkdirSync("mydata");
//write file
fs.writeFileSync("mydata/f1.txt","some data");
fs.appendFileSync("mydata/f1.txt","\nappending more data");
// fs.renameFileSync("old name of file and path "," new file name and path")
fs.renameSync("mydata/f1.txt","mydata/fnew.txt");
// fs.copyFileSync("file name for copy content ", "destination to past data")
fs.copyFileSync("mydata/fnew.txt","mydata/f2.txt");
var d1=fs.readFileSync("mydata/fnew.txt","utf-8");
var d2=fs.readFileSync("mydata/f2.txt","utf-8");
console.log("File 1 data "+d1)
console.log("File 2 data "+d2)
// for delete folder and entire files 
// fs.rmsync("mydata",{"recursive": true}) 