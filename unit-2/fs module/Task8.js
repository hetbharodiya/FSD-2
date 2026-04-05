//given a json object in ft.txt file , read data find the perameter of circle 
// and sqaure and append the result in the same file .also print in console

const fs=require("fs");
var d=fs.readFileSync("ft.txt","utf-8");
var ob=JSON.parse(d);
var r=ob[0].diameter/2
var p_c=2*3.14*r;
var p_s=4*ob[1].side;
console.log(`perimeter of circle is ${p_c} & square is ${p_s}`);
fs.appendFileSync("ft.txt",`perimeter of circle is &${p_c} & sqare is ${p_s}`);



