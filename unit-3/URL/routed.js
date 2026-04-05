const http=require("http");
//1.create server
var server=http.createServer((req,res)=>{
    if(req.url == "/")
    {
        res.writeHead(200,{"content-type":"text/html"});
        res.write("<h1>welcome to home</h1>");
        res.write("<img src='image1.png'>image 1</img>")
        res.end();
    }
    else if(req.url=="/about"){
        res.writeHead(200,{"content-type":"text/html"});
        res.write("<h2>About us</h2>");
        res.end();
    }
    else{
        res.writeHead(404,{"content-type":"text/html"});
        res.write("<h1> page not found</h1>");
        res.end();
    }
});
server.listen(3001,()=>{
    console.log("server started, visit http://localhost:3001");
});