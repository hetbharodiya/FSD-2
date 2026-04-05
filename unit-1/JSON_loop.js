// for in loop is use in both object and Array
// for of loop is use in Array

var arr=[10,20,30]
var obj={"name":"dpb",
          "rollno":50};

          obj.name="dhruvi";
          obj ["name"]="dhruvi";
          var n="name";
          obj[n]="dhruvi";


for (x in arr) //in for in loop itrate throw  key
    console.log(x+"-->"+arr[x]);
for(x in obj)
    console.log(x+"-->"+obj[x]);
no
for (x of arr) //in for of loop itrate throw  valaue
    console.log(x+"-->"+arr[x]);
// for(x of obj) // this give error because of for of loop 
//     console.log(x+"-->"+obj[x]);

const sub={"FSD":[
    {"Topic":"HTML","course":"Beginer","content":["tags","table","form"]},
    {"Topic":"CSS","Course":"Beginer","Content":["tags","table","form"]}
                ]
};

for(x in sub.FSD)
{
    for(y in sub.FSD[x])
    {
        console.log(y+"-->"+sub.FSD[x][y])
    }
}