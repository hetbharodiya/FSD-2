const EventEmitter=require("events");
const ee=new EventEmitter();
function hello()
{
    console.log("Hello World")
}
function hello1()
{
    console.log("Hello Universe")
}
// register multiple function on single event
ee.on("he",hello);
ee.on("he",hello1)
ee.emit("he");

ee.on("bye",(n)=>{console.log("GoodBye"+n);});
ee.emit("bye"," dhruvi");
ee.emit("bye"," world");
ee.emit("bye"," USA");

console.log("No of listner"+ee.listenerCount("he"));
ee.removeListener("he",hello);
console.log("after remove");

ee.emit("he")
ee.
//ee.removeAllListeners();// in this case all event  listner are deleted
ee.removeAllListeners("bye");// this will remove all bye event listner 
console.log("after remove all");
ee.emit("bye")

