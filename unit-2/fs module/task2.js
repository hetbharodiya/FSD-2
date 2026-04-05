//  create 2 number m1 and m2 and initialze them increment them and print their sum every 15 ms 
var n1=3;
var n2=4;
setInterval(()=>{
    console.log(++n1 + ++n2)
},50);