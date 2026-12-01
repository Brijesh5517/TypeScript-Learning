"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let num = 123;
let newnum = num;
let num2 = 123;
let newNum2 = num2;
let bookstring = '{"name":"Birjsh is Hero"}';
let bookobject = JSON.parse(bookstring);
console.log(bookobject.name);
function printme(msg) {
    console.log(msg);
}
console.log(printme("Hello brijesh"));
//# sourceMappingURL=moretype.js.map