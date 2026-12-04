// class User{
//     name:string;
//     constructor(name:string){
        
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

class Chai{
    public flavor:string;
    constructor(flavor:string, price:number){
        this.flavor=flavor;
        this.price=price;
    }
    private secretIncredients:string="elachi";
    
    public get ingredient() : string {
        return this.secretIncredients
    }
    protected price:number;
    public get Price(): number{
        return this.Price;
    }
    
}
// const masalaChai=new Chai("Masala",25);
// masalaChai.Price
class cup{
    readonly capacity:number;
    constructor(capacity:number){
        this.capacity=capacity
    }
}
const mycup=new cup(250);
class User {

   private _name :string;
   constructor(name:string){
    this._name=name;
   }

   get name() {
      return this._name;
   }
   set name(name:string){
    this._name=name;
   }
}

const u = new User("Brijesh");

console.log(u.name);