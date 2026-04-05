const http=require("http");
const fs=require("fs")
// const server=http.createServer((req,res)=>{
//     if(req.url=="/gallary"){
//         res.write("<img src='/image_path' alt='image>");
//         res.end()
//     }
//     if(req.url=='/image_path'){
//         res.writeHead(200,{"content-type":"image/png"});
//         var d=fs.readFileSync("image1.png");
//         res.end(d);

//     }
//     else{
//         res.writeHead(404,{"content-type":"text/plain"});
//         res.write("<h1> page not found</h1>");
//         res.end();
//     }
// });
// server.listen(3002,()=>{
//     console.log("server started, visit http://localhost:3002");
// });

const server=http.createServer((req,res)=>{
    if(req.url=='/gallary'){
        res.writeHead(200,{"content-type":"image/html"});
        res.end("<img src='/a' alt='image'>");
    }
    else if(req.url=="/a"){
        res.writeHead(404,{"content-type":"image/jpeg"});
        var d =fs.readFileSync("image1.png");
        res.end(d);
    }
    else{
        res.writeHead(404,{"content-type":"text/plain"});
        res.end("page not found")
    }
});
server.listen(3002,()=>{
    console.log("server started, visit http://localhost:3002");
});





