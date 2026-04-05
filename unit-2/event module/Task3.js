// create a event to find perimeter of circle and square .
//also before firing the event check if redius is negative or not using event any gr.
//if negative display please enter positive redius create same event two check if side is negative or not .
//event is any gs negative side 

// const EventEmitter=require("events")
// const ee=new EventEmitter();
// var r=12;
// var s=-5;
// ee.on("peri",(r,s)=>{
//     if(r<0){
//         ee.emit("gr") 
//     }
//     else{
//         console.log("Perimiter of circle:",(2*3.14*r))
//     }
//     if(s<0){
//         ee.emit("gs")
//     }
//     else{
//         console.log("perimiter of square:",(4*s));
//     }
// });
// ee.on("gr",()=>{
//     console.log("Enter positive redius");
// })
// ee.on("gs",()=>{
//     console.log("Enter positive sqaure")
// })
// ee.emit("peri",r,s);

const EventEmitter=require("events")
const ee=new EventEmitter();
var r=12;
var s=-5;
ee.on("peri",(r,s)=>{
    if(r<0)
    {
        ee.emit("negr")
    }
    else{
        var p_c=2*3.14*r;
        console.log("perimiter of circle "+ p_c);
    }
    if(s<0){
        ee.emit("negs");
    }
    else{
        var p_s=4*s;
        console.log("square peri:"+p_s);
    }
});
ee.on("negr",()=>{
    console.log("radius must be positive ");
});
ee.on("negs",()=>{
    console.log("side must be postive");
});
ee.emit("peri",r,s);