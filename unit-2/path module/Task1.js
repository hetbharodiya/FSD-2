// given a path extract directory name create the extracted folder at current location.
// extract the file name from given path
// create that file in the created folder and write some data inside . 
// copy this file to other file and delete the original 
const path=require("path");
const fs=require("fs");
var pm="LJU/f1.txt"
var dir=path.dirname(pm)
var fn=path.basename(pm)
fs.mkdirSync(dir)
// fs.writeFileSync(dir+"/"+fn,"there is some data") this is second method to make 
fs.writeFileSync(path.join(dir,fn),"there is some data");
fs.copyFileSync(path.join(dir,fn),path.join(dir,"f2.txt"));;
fs.unlinkSync(path.join(dir,fn));
console.log("Delete success");