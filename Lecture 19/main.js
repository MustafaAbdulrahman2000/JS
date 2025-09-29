/*
let dateNow = new Date();
let birthDate = new Date("2000-6-5");

let seconds = (dateNow - birthDate)  / 1000;
let minutes = seconds / 60;
let hours = minutes / 60; 
let days = hours / 24;
let months = days / 30;
let years = months / 12;

console.log(`${Number.parseInt(seconds)} Seconds`);
console.log(`${Number.parseInt(minutes)} Minutes`);
console.log(`${Number.parseInt(hours)} Hours`);
console.log(`${Number.parseInt(days)} Days`);
console.log(`${Number.parseInt(months)} Months`);
console.log(`${Number.parseInt(years)} Years`);
*/

/*
let date = new Date();

date.setTime(315569520000);
date.setHours(0);
date.setMinutes(0);
date.setSeconds(1);
console.log(date);

// Needed Output
//"Tue Jan 01 1980 00:00:01 GMT+0200 (Eastern European Standard Time)"
*/

/*
let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
let date = new Date();

date.setDate(0);
console.log(date);
console.log(`Previous Month Is ${months[date.getMonth()]} And Last Day Is ${date.getDate()}`)


// Needed Output
//"Sat Apr 30 2022 18:13:20 GMT+0200 (Eastern European Standard Time)"
//"Previous Month Is April And Last Day Is 30"
*/

/*
let birthDate1 = new Date("2000 6 5");
let birthDate2 = new Date(2000,5,5);
let birthDate3 = new Date(Date.parse("2000 6 5"));



console.log(birthDate1);
console.log(birthDate2);
console.log(birthDate3);
*/

/*
let timeBefore = performance.now();

for (let i = 1; i <= 99999; ++i) {
    console.log(i);
}

let timeAfter = performance.now();

console.log(`Loop Took ${timeAfter - timeBefore} Milliseconds.`);
*/

/*

// 140 340 540 740 940 1140
// 14 + 140 + 200 * i

// Write Your Generator Function Here
function* gen() {
    let acc = 14;
    let factor1 = 140;
    let factor2 = 200;
    let count = 0;

    yield acc;

    while(true) {
        yield  acc += factor1 + (factor2 * count++);    
    }
}

let generator = gen();

console.log(generator.next()); // {value: 14, done: false}
console.log(generator.next()); // {value: 154, done: false}
console.log(generator.next()); // {value: 494, done: false}
console.log(generator.next()); // {value: 1034, done: false}
console.log(generator.next()); // {value: 1774, done: false}
console.log(generator.next()); // {value: 2714, done: false}
console.log(generator.next()); // {value: 3854, done: false}
console.log(generator.next()); // {value: 5194, done: false}
console.log(generator.next()); // {value: 6734, done: false}
*/

/*

function* genNumbers() {
    yield* [1, 2, 2, 2, 3, 4, 5];
}
function* genLetters() {
    yield* ["A", "B", "B", "B", "C", "D"];
}
  
// Write Your Generator Function Here
function* genAll() {
    let numSet = new Set();
    let numbers = genNumbers();
    for (const num of numbers) {
        numSet.add(num);
    }

    let letSet = new Set();
    let letters = genLetters();
    for (const letter of letters) {
        numSet.add(letter);
    }

    for (const num of numSet) {
        yield num;
    }

    for (const letter of letSet) {
        yield letter;
    }
}

let generator = genAll();

console.log(generator.next()); // {value: 1, done: false}
console.log(generator.next()); // {value: 2, done: false}
console.log(generator.next()); // {value: 3, done: false}
console.log(generator.next()); // {value: 4, done: false}
console.log(generator.next()); // {value: 5, done: false}
console.log(generator.next()); // {value: "A", done: false}
console.log(generator.next()); // {value: "B", done: false}
console.log(generator.next()); // {value: "C", done: false}
console.log(generator.next()); // {value: "D", done: false}
*/

/*
import calc from "./mod-one.js";
import * as modOne from "./mod-two.js";

// main.js File
console.log(calc(modOne.numOne, modOne.numTwo, modOne.numThree)); // 60
*/

