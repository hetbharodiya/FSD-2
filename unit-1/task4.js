//given a JSON array create a function FL such that it prints an object with first element of array as key and last element of array as it's value
var arr=["abc",'pqr','xyz','mno'];
function fl(arr)
{
    var ob={}
    ob[arr[0]]=arr[arr.length-1]   
    console.log(ob)
}

fl(arr)