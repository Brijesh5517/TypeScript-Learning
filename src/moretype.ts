let num=123;
let newnum=num as  unknown as string;

let num2:unknown=123;
let newNum2=num2 as string;
//console.log((num2 as string).toUpperCase());

type book={
    name:string
};
let bookstring='{"name":"Birjsh is Hero"}';
let bookobject= JSON.parse(bookstring) as book;
console.log(bookobject.name);


function printme(msg:string) :void{
    console.log(msg);

}

console.log(printme("Hello brijesh"))