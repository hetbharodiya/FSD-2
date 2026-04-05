const fs=require("fs");
const http=require("http");
const url=require("url");
const server=http.createServer((req,res)=>{
    if(req.url=='/'){
        res.writeHead(200,{"content-type":"text/html"});
        res.write("Welcome to Home page <br>");
        res.write("<a href='/about'>About us </a><br>");
        res.write("<a href='/contect'> Contect us </a><br>");
        res.write("<a href='/api'> api route </a>");
        res.end()
    }
    else if(req.url=="/about")
    {
        res.writeHead(200,{"content-type":"text/html"});
        res.end("<b style='color:blue'> welcome to LJU </b>");
    }
    else if (req.url=="/contect"){
        res.writeHead(200,{"content-type":"text/html"});
        res.end("<i style='color:red'>abc@lju.edu.in</i>");
    }
    else if(req.url=="/api"){
        var ob={"name":"rahul", "course":"Nodejs","status":"Enrolled"}
        res.writeHead(200,{"content-type":"application/json"});
        res.write(JSON.stringify(ob));
        res.end()
    }
    else{
        res.writeHead(404,{"content-type":"text/plain"});
        res.end("page not found")
    }
});
server.listen(3002,()=>{
    console.log("server started, visit http://localhost:3002");
});