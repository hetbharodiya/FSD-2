//given marks of 5 subjects, create an event calculate that finds sum of this marks.
//create and event percentage that finds percentage from total marks 125 . 
//create and event marksheet that displace marks of each subjects , total , percentage
const EventEmitter=require("events")
const fs=require("fs")
const ee=new EventEmitter();
var marks=[20,18,19,23,21];
ee.on("Calculate",(m)=>{
    var total=0;
    for(i=0;i<m.length;i++)
        total=total+m[i];
    ee.emit("percentage",total);
});

ee.on("percentage",(t)=>{
    var p=t/125*100;
    console.log("total  "+t);
    console.log("percentage  "+p);
    ee.emit("marksheet",t,p);
});

ee.on("marksheet",(t,p)=>{
    fs.writeFileSync("ms.txt",
        `Marks of all subjects:${marks}\n percentage:${p} and \n Total:${t}`);
});
ee.emit("Calculate",marks);