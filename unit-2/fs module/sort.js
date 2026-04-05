//read a file which has space seprate numbers sort then 
// in ascending number and write output on console and a text file 

const fs=require("fs")
var d=fs.readFileSync("nos.txt","utf-8")
// convert to array
var arr=d.split(" ");
var s=arr.sort((a,b)=>a-b);
console.log("sorted values "+ s)
fs.writeFileSync("s_number.txt",s.toString());