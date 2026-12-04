const myarray:string[]=["Br","ij","esh"];
const mynum:number[]=[3,5,6,7];
const newarray: Array<number>=[6,3,5,8];
// console.log(myarray,mynum,newarray); //[ 'Br', 'ij', 'esh' ] [ 3, 5, 6, 7 ] [ 6, 3, 5, 8 ]

type User={
    name:string;
    id:number
}
const alluser:User[]=[
    {name:"a",id:1},
    {name:"b",id:2},
    {name:"c",id:3},
    {name:"d",id:4}
];
// console.log(alluser)
const cities: readonly string[]=["patna","Delhi"];
let city: readonly string[];
// console.log(cities,city)//error 
// let chai:[string, number]
const mixarray:(string|number)[]=["st",2,"df","dsjgf"];
// console.log(mixarray)
let chai:[string,number];
chai=["masala",20];
chai=["Extra masala",25];
// console.log(chai)
const chaimasala:[name:string,price:number]=["chai",25]
enum Direction{
    up,down,left,right
}
let move:Direction=Direction.up;
// console.log(move)
type newDirecation= "Up"|"Dowm"|"Right"|"Left";
let newmove:newDirecation="Up";
// console.log(newmove);
enum status{
    pending=1000,
    approved=1001,
    rejected=1002
}
let mystatus=status.approved;
// console.log(mystatus);

enum newStatus{
    Pending="Pending",
    Approved="Approved",
    Rejected="Rejected"
}
let mystatusnew=newStatus.Approved;

// console.log(mystatusnew)
let t:[string,number]=[" Brijesh" ,25];
console.log(t)
t.push("Brijesh.lnu");
console.log(t)
t=["rbijesh",2]

