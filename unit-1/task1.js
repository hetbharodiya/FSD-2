const a = { "A": "LJU",
    "B": ["CSE", "IT", "CE"],
    "C": [{ "D": "Hi", "E": ["are", 4, { "F": ["semester", "we"] }] }],
    "G": { "H": "student", "I": ["of", "!"] },
    "J": [{ "K": "python", "L": "branch" }, "FSD-2"] }


    console.log(`${a.C[0].D} ${a.G.I[1]} 
        ${a.C[0].E[2].F[1]} ${a.C[0].E[0]} ${a.G.H} ${a.G.I[0]} 
        ${a.C[0].E[2].F[0]} ${a.C[0].E[1]} ${a.G.I[0]} ${a.B[0]} ${a.J[0].L}  `)

    console.log("your data is" + JSON.stringify(a))

    


    var obj=JSON.parse('{"fruit":"apple"}',function(a,b){
            if(b=="apple")
                return "orange";
            else
                return b;
        }
    );

    console.log(obj)


var obj1=JSON.parse(`{"name":"abc","rollno":50}`,
    function(a,b){
        return b+"LJU";
    }
);

console.log(obj1);