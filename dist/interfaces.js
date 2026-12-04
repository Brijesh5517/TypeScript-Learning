"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
;
const user = {
    name: "Brijesh",
    greet() {
        console.log("Hello", this.name);
    }
};
user.greet();
;
const addme = (x, y) => x + y;
//console.log(addme(10,45))
function print(value) {
    console.log(value);
    return value;
}
// print("10");
// print(true);
// print("Brijesh")
function combine(a, b) {
    return String(a) + String(b);
}
console.log(combine(5, 7));
console.log(combine(7, 5));
console.log(combine(566, 7));
//# sourceMappingURL=interfaces.js.map