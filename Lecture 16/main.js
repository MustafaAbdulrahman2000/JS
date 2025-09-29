/*
let setOfNumbers = new Set([10]);

setOfNumbers.add(20).add(setOfNumbers.size);

console.log(setOfNumbers);

console.log(`${[...setOfNumbers][setOfNumbers.size - 1]}`);
*/

/*
let myFriends = ["Osama", "Ahmed", "Sayed", "Sayed", "Mahmoud", "Osama"];

console.log(new Set(myFriends.sort()));

// Needed Output
//(4) ['Ahmed', 'Mahmoud', 'Osama', 'Sayed']
*/

/*
let myInfo = {
    username: "Osama",
    role: "Admin",
    country: "Egypt",
  };
  
let keys = Object.keys(myInfo);  
let {username, role, country} = myInfo;

let myMap = new Map([
    [keys[0], username],
    [keys[1], role],
    [keys[2], country]
]);

console.log(myMap);
console.log(myMap.size);
console.log(myMap.has("role"));

// Needed Output
//Map(3) {'username' => 'Osama', 'role' => 'Admin', 'country' => 'Egypt'}
//3
//true
*/

/*
console.log(Number([..."100020003000"].sort().join("")));
*/

/*
let theName = "Elzero";

let [a ,b ,c ,d ,e ,f] = theName;

let arr1 = theName.split("");
let arr2 = Array.from(theName);
let arr3 = [...theName];
let arr4 = [theName[0], theName[1], theName[2], theName[3], theName[4], theName[5]];
let arr5 = [a,b,c,d,e,f];

console.log(arr1);
console.log(arr2);
console.log(arr3);
console.log(arr4);
console.log(arr5);

// Needed Output
//['E', 'l', 'z', 'e', 'r', 'o']
*/

/*
// let chars = ["A", "B", "C", "D", "E", 10, 15, 6];

// let chars = ["A", "B", "C", 20, "D", "E", 10, 15, 6];

//let chars = ["Z", "Y", "A", "D", "E", 10, 1];

function splitArrays(arr) {
  let arr1 = [];
  let arr2 = [];

  let count1 = 0;
  let count2 = 0;

  for (let i = 0; i < arr.length; ++i) {
    if (typeof arr[i] === "string")
      arr1[count1++] = arr[i];

    else if (typeof arr[i] === "number") 
      arr2[count2++] = arr[i];
  }

  return {
    "string array": arr1,
    "number array": arr2,
  };
}

function mergeArrays(arrays) {
  let stringArray = arrays["string array"];
  let numberArray = arrays["number array"];

  let mergedArray = [...numberArray,...stringArray];

  return mergedArray;
}

function play(arr) {
  let splittedArrays = splitArrays(arr);
  let numberArrayLength = splittedArrays["number array"].length;
  let mergedArray = mergeArrays(splittedArrays);

  return mergedArray.copyWithin(0, numberArrayLength, numberArrayLength * 2);
}

console.log(play(chars));


// Needed Output
//['A', 'B', 'C', 'A', 'B', 'C', 'D', 'E']
//['A', 'B', 'C', 'D', 'A', 'B', 'C', 'D', 'E']
//["Z", "Y", "Z", "Y", "A", "D", "E"]
*/

/*
let numsOne = [1, 2, 3];
let numsTwo = [4, 5, 6];

// Method [1]
let method1 = [...numsOne,...numsTwo];

// Method [2]
let method2 = numsOne.concat(numsTwo);

// Method [3]
let method3 = Array.from(new Set(numsOne).add(numsTwo[0]).add(numsTwo[1]).add(numsTwo[2]));

console.log(method1);
console.log(method2);
console.log(method3);

// Needed Output
//[1, 2, 3, 4, 5, 6]
*/

/*
let n1 = [10, 30, 10, 20];
let n2 = [30, 20, 10];



console.log ( Number(Array.from(new Set(Array.from([n1.pop(), n2.pop()].join("")).sort().reverse())).join("")) );



// Needed Output
210
*/

