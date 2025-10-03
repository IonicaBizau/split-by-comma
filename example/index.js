"use strict";

const splitByComma = require("../lib");

console.log(splitByComma("foo,bar, baz"));
// => [ 'foo', 'bar', 'baz' ]

console.log(splitByComma("1,  2, 3,4"));
// => [ '1', '2', '3', '4' ]



// Map function option: transform each item while splitting
splitByComma("a,b,c", { map: s => s.toUpperCase() }) 
// → ["A","B","C"]


// Count occurrences: return frequency of each item
splitByComma("a,b,a", { count: true }) 
// → { a: 2, b: 1 }




