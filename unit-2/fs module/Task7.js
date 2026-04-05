//given an object in json file,print this object on console and t7.txt file 
const fs=require("fs")
var d=fs.readFileSync("fj.json","utf-8");
console.log(d);
fs.writeFileSync("t7.txt",d);