const myobj={
    name:"brijesh",
    age:23

};
let user:{
    name:string,
    age: number
};
user={
    name:"Brijesh",
    age:45
}
type userType={
    name:string,
    age:number,
    email:string
}
const myuser:userType={
    name:"Brijeh",
    age:23,
    email:"sjb"
}
// console.log(myobj, typeof myobj);
// console.log(user, typeof user);

type chai={
    name:string;
    price:number;
    ishot:boolean
};
const updateChai=(updates: Partial<chai>)=>{
    console.log("ipdating chai: ",updates);
    

}
// updateChai({price:25});
// updateChai({ishot:true})
// updateChai({})

type charorder={
    name?:string;
    quantity?:number
};
const placeorder=(order:Required<charorder>)=>{
    console.log("placing order: ", order)
};
placeorder({name:"Brijesh",quantity:20});
type newchaiorder=Required<charorder>;
const mynewobject:newchaiorder={
    name:"Brijesh is awosome",
    quantity:20
}
console.log(mynewobject);
