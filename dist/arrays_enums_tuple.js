"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const myarray = ["Br", "ij", "esh"];
const mynum = [3, 5, 6, 7];
const newarray = [6, 3, 5, 8];
const alluser = [
    { name: "a", id: 1 },
    { name: "b", id: 2 },
    { name: "c", id: 3 },
    { name: "d", id: 4 }
];
// console.log(alluser)
const cities = ["patna", "Delhi"];
let city;
// console.log(cities,city)//error 
// let chai:[string, number]
const mixarray = ["st", 2, "df", "dsjgf"];
// console.log(mixarray)
let chai;
chai = ["masala", 20];
chai = ["Extra masala", 25];
// console.log(chai)
const chaimasala = ["chai", 25];
var Direction;
(function (Direction) {
    Direction[Direction["up"] = 0] = "up";
    Direction[Direction["down"] = 1] = "down";
    Direction[Direction["left"] = 2] = "left";
    Direction[Direction["right"] = 3] = "right";
})(Direction || (Direction = {}));
let move = Direction.up;
let newmove = "Up";
// console.log(newmove);
var status;
(function (status) {
    status[status["pending"] = 1000] = "pending";
    status[status["approved"] = 1001] = "approved";
    status[status["rejected"] = 1002] = "rejected";
})(status || (status = {}));
let mystatus = status.approved;
// console.log(mystatus);
var newStatus;
(function (newStatus) {
    newStatus["Pending"] = "Pending";
    newStatus["Approved"] = "Approved";
    newStatus["Rejected"] = "Rejected";
})(newStatus || (newStatus = {}));
let mystatusnew = newStatus.Approved;
// console.log(mystatusnew)
const t = [" Brijesh", 25];
console.log(t);
t.push("Brijesh.lnu");
console.log(t);
//# sourceMappingURL=arrays_enums_tuple.js.map