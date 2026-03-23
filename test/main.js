// main.js
const { sum } = require('./sum.py')

const { temp } = require('./temp.py')

let t1 = sum(3, 4);
let t2 = temp();
console.log(t1);
console.log(t2);