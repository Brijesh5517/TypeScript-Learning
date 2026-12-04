"use strict";
// class User{
//     name:string;
//     constructor(name:string){
Object.defineProperty(exports, "__esModule", { value: true });
//         console.log("Inside construtor ",this);
//         this.name=name;
//         //console.log("Inside construtor ",this);
//     }
// }
//  const u1=new User("Brijesh");
//  u1.name="Alpha";
// const u2=new User("LNU");
// u2.name="Beta";
// console.log("u1: ",u1," u2: ",u2);
// class User{
//     constructor(public name:string,public age:number){
//     }
// }
// const u1=new User("Brijesh",24);
// console.log(u1);
class Chai {
    flavor;
    constructor(flavor, price) {
        this.flavor = flavor;
        this.price = price;
    }
    secretIncredients = "elachi";
    get ingredient() {
        return this.secretIncredients;
    }
    price;
    get Price() {
        return this.Price;
    }
}
// const masalaChai=new Chai("Masala",25);
// masalaChai.Price
class cup {
    capacity;
    constructor(capacity) {
        this.capacity = capacity;
    }
}
const mycup = new cup(250);
class User {
    _name;
    constructor(name) {
        this._name = name;
    }
    get name() {
        return this._name;
    }
    set name(name) {
        this._name = name;
    }
}
const u = new User("Brijesh");
console.log(u.name);
//# sourceMappingURL=oops.js.map