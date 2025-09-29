/*
// Examples
console.log(100_000); // 100000
console.log(100000); // 100000
console.log(5e4 + 5e4); // 100000

// Your Solutions
console.log(40000 + 60000); // 100000
console.log(150000 - 50000); // 100000
console.log(20 * 5000); // 100000
console.log(200000 / 2); // 100000
console.log(10 ** 5); // 100000
console.log(Math.pow(10,5)); // 100000
console.log(Math.round(99999.5)); // 100000
console.log(Math.min(10**5,100**3,10e6)); // 100000
console.log(Math.floor(100000.9)); // 100000
console.log(Number.parseInt("100000")); // 100000
*/

/*
console.log(Number.MIN_SAFE_INTEGER * -1); // 9007199254740991
*/

/*
console.log((Number.MAX_SAFE_INTEGER - Number.MAX_SAFE_INTEGER) + Number("16")); // 16
*/

/*
let myVar = "100.56789 Views";

console.log(Number.parseInt(myVar)); // 100
console.log(Number(Number.parseFloat(myVar).toFixed(2))); // 100.57
*/

/*
let num = 10;

console.log(Number(Number.isInteger(num)) + Number(Number.isInteger(num))); // 2
*/

/*
let flt = 10.4;

console.log(Math.floor(flt)); // 10
console.log(Math.round(flt)); // 10
console.log(Math.trunc(flt)); // 10
console.log(Number.parseInt(flt)); // 10
console.log(Number(flt.toFixed(0))); // 10
*/

/*
console.log(Math.trunc(Math.random() * (4-0) + 0)); // 0 || 1 || 2 || 3 || 4
*/

/*
let userName = "Elzero";
console.log(userName[0].toLowerCase()); // e
console.log(userName.charAt(0).toLowerCase()); // e
console.log(userName.substring(0,1).toLowerCase()); // e
console.log(userName.substr(0,1).toLowerCase()); // e
console.log(userName.slice(0,1).toLowerCase()); // e
console.log(userName.split("")[0].toLowerCase().repeat(3)); // eee
*/

/*
let word = "Elzero";
let letterZ = "z";
let letterE = "e";
let letterO = "O";

console.log(word.includes(letterZ,0)); // True
console.log(word.startsWith(letterE.toUpperCase())); // True
console.log(word.endsWith(letterO.toLowerCase())); // True
*/
