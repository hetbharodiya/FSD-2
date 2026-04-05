const url=require("url")
var u="https://video.google.com:80/abc/home.html?a='dhruvi'#test";
var pu=url.parse(u,true);
// console.log(pu);
console.log("protocol used is  "+pu.protocol);
console.log("Query is  "+pu.query.a)