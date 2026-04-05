const fs=require("fs");
const http=require("http");
const url=require("url");
var u="https://www.google.com/exam.txt?c1=Hello&c2=FSD2+T1+Test&c3=Welcome+to+LJU#AllTheBest";
var pu=url.parse(u,true);
fs.writeFileSync("."+pu.pathname,` ${pu.query.c1} ! \n ${pu.query.c3} ${pu.query.c2} \n ${pu.hash}`);

const server=http.createServer((req,res)=>{
    if(req.url=='/'){
        res.writeHead(200,{"content-type":"text/html"});
        var d=fs.readFileSync("."+pu.pathname,"utf-8");
        var nd=d.replaceAll("\n","<br>")
        res.end("<h1 style='color:red'>"+nd+"</h1>")
    }
    else{
        res.writeHead(404,{"content-type":"text/plain"});
        res.end("page not found")
    }
});
server.listen(3002,()=>{
    console.log("server started, visit http://localhost:3002");
});