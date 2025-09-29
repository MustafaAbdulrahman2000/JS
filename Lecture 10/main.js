/*
let mix = [1, 2, 3, "E", 4, "l", "z", "e", "r", 5, "o"];

let newArray = mix.map((element, index, array) => (typeof element === "string") ? element : "");
let finalText = newArray.reduce((accumulator, currentValue, currentIndex, array) => {
    accumulator = accumulator + "" + currentValue;
    return accumulator;
});

console.log(finalText);
// Elzero
*/

/*
let myString = "EElllzzzzzzzeroo";

let finalText = myString.split("").filter((element, index, array) => {
    let tempArr = array.slice(index + 1);

    return (tempArr.indexOf(element) === -1);
}).join("");

console.log(finalText); // Elzero
*/

/*
let myArray = ["E", "l", "z", ["e", "r"], "o"];

let finalText = myArray.reduce((acc, cv, ci, array) => {
    if (Array.isArray(cv) !== true)
        return acc += cv;
    else
        return acc += cv.join("");
});

console.log(finalText);
// Elzero

*/

/*
let numsAndStrings = [1, 10, -10, -20, 5, "A", 3, "B", "C"];

let finalArr = numsAndStrings.filter((element, index, array) =>  typeof element !== "string")
                          .map((element, index, arr) => element * -1);

console.log(finalArr)

// [-1, -10, 10, 20, -5, -3]
*/

/*
let nums = [2, 12, 11, 5, 10, 1, 99];

let result = nums.reduce((acc, cv, ci, array) => {
    if (cv % 2 === 0)
        return acc * cv;
    else
        return acc + cv;
},1);

console.log(result);
// 500
*/

