const http=require("http");
const fs=require("fs");

const server=http.createServer((req,res)=>{
    if(req.url=='/gallary'){
        res.writeHead(200,{"content-type":"image/html"});
        res.end("<img src='/a' alt='image'>");
    }
    else if(req.url=="/login"){
        res.writeHead(404,{"content-type":"text/html"});
        var d =fs.readFileSync("login.html");
        res.end(d);
    }
    else if(req.url=="/abc.css")
    {
        res.writeHead(200,{"content-type":"text/css"});
        var cdata=fs.readFileSync("abc.css");
        res.end(cdata);
    }
    else{
        res.writeHead(404,{"content-type":"text/plain"});
        res.end("page not found")
    }
});
server.listen(3002,()=>{
    console.log("server started, visit http://localhost:3002");
});