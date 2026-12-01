type teaRecipe={
    milk:number,
    water:number
}

class masalaChai implements teaRecipe {
    milk=50;
    water=100
}
// type cupsize="small"|"large"
// class chai implements cupsize{

// }

interface User {
    name: string;
    age: number;
};
interface User{
    email?:string
}
const user: User = {
    name: "Brijesh",
    age: 23,
    email:"brihhhg"
};

type config={
    readonly appname:string
    version:number
};
const cfg:config={
    appname :"MasterJi",
    version: 1
}
// cfg.appname="akjbdsa"