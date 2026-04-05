//write a js to store a array of oject having hight and name in JSON display data of person with highest hight 
var person=[{name:"JAKE", height:188},
            {name:"Tom", height:326},
            {name:"Nancy",height:248},
            {name:"Glory",height:314}
]
var sor=person.sort((a,b)=>
b.height-a.height);
console.log(`person having maximum hight of ${sor[0].height} has name ${sor[0].name}`)



