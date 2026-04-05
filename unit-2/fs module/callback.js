function hello1(cd)
{
    setTimeout(()=>
    {
        console.log("Hello");
        cd()
    },2000);
}
 function bye()
 {
     console.log("bye");
 }
 hello1(bye)
//---------- mathod 2----------
 function hello2()
 {
     setTimeout(()=>
     {
         console.log("Hello");
         bye()
     },2000);
 }
 function bye()
 {
     console.log("bye");
 }
 hello2()


//-------setInterval----

 function hello3(cb)
 {
     setInterval(()=>
     {
         console.log("Hello");
         cb()
     },2000);
 }
 function bye()
 {
     console.log("bye");
 }
 hello3(bye)