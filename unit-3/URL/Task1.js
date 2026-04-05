const url=require("url")

var u="http://localhost:8080/defult.html?year=2025&month=feb";
var u2="http://localhost:8080/test?m1=50&m2=60&m3=70";

var a=url.parse(u,true)

var year=a["query"]["year"]

if(year%400==0 || (year%4==0 && year%100!=0)){
    console.log("year is leaf year")
}
else{
    console.log("year is not leaf year")
}


var a2=url.parse(u2,true);

var n1=parseInt(a2.query["m1"])
var n2=parseInt(a2.query["m2"])
var n3=parseInt(a2.query["m3"])

console.log("product :",n1*n2*n3)
console.log("average :",(n1+n2+n3)/3)
