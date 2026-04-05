// create a file help.txt write text you are creating a file.
// append a text you are appending data
// copy file to help1.txt read the file print data on console and at the end 
// print thanks for using my program.
// write append copy read sequence must be maintain but all calls are async

const fs=require("fs")
fs.writeFile("help.txt","you are creating a file",(err)=>{
    // if(err) throw err this will also work 
    if(err)
        console.log(err);
    console.log("file written");
    fs.appendFile("help.txt",' Appending data ',(err)=>{
        if (err)
            console.log(err);
        console.log("append successfully");
        fs.copyFile("help.txt",'help1.txt',(err)=>{
            if(err)
                console.log(err)
            console.log("copy success");
            fs.readFile("help.txt","utf-8",(err,data)=>{
                if(err)
                    console.log(err);
                console.log(data);
                console.log("Thank you for using my program");
            });
        });
    });

});