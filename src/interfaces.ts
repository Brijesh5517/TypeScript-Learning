// interface User{
//     name:string;
//     age:number
// };
// const user1:User={
// name:"Brijesh",
// age:23
// };
// interface shop{
//     readonly id:number;
//     name:string
// }
// const sh:shop={id:1,name:"Bhgd"}
interface User {
    name: string;
    greet(): void;
};
const user: User = {
    name: "Brijesh",

    greet() {
        console.log("Hello",this.name);
    }
};

user.greet();
interface Add{
    (a:number,b:number):number;
};
const addme:Add=(x,y)=>x+y;
//console.log(addme(10,45))
function print<T>(value:T):T{
    console.log(value);
    return value;
}
// print("10");
// print(true);
// print("Brijesh")

function combine<T>(a:T,b:T):string{
    return String(a)+String(b)
}
console.log(combine(5,7));
console.log(combine(7,5));
console.log(combine(566,7))
