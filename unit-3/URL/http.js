const http=require("http");

//1. create server
var server=http.createServer((req,res)=>{
    console.log(req.url);
    
    //2. write header
    res.writeHead(200,{"content-type":"text/html"});    
    
    //3.write response
    res.write("<h1 style='color:green'>Hello world</h1>");

    //4.end response
    res.end("Last line");
});

server.listen(3000,()=>{
    console.log("server started at port 3000");
});

//5.start server