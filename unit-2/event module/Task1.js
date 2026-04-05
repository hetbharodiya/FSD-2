// use event module to simulate sequence as below
//1.connection event prints connection successfull and triggers data received event. 
//2.data received event prints data received successfully.
//3. print thank you at the end

const EventEmitter=require("events");
const ee=new EventEmitter();
function connect()
{
    console.log("connection successfully");
    ee.on("dr",recive_data)
    ee.emit("dr")
}
function recive_data()
{
    console.log("data recived successfully");
    console.log("thank you")
}

ee.on("he",connect)
ee.emit("he")

//---------------------- other option-----------//
const EventEmitter=require("events");
const ee=new EventEmitter();
