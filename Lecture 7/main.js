/*
let start = 10;
let end = 100;
let exclude = 40;

for (let i = start; i <= end; i+=10) {
   if (i !== exclude) {
    document.write(i);
    document.write("<br>");
   }
}

// Output
10
20
30
50
60
70
80
90
100
*/

/*
let start = 10;
let end = 0;
let stop = 3;

for (let i = start; i >= end; i--) {
    if (i < 3)
        break;

    if (i < 10)
        document.write("0" + i + "<br>");

    if (i == start)
        document.write(i + "<br>");    
}

// Output
10
09
08
07
06
05
04
03
*/

/*
let start = 1;
let end = 6;
let breaker = 2;

for (let i = start; i <= end; i++) {
    document.write(i + "<br>");

    for (let j = start; j <= breaker; j++) {
        document.write("-- " + breaker * j + "<br>");
    }

}

// Output
1
-- 2
-- 4
2
-- 2
-- 4
3
-- 2
-- 4
4
-- 2
-- 4
5
-- 2
-- 4
6
-- 2
-- 4
*/

/*
let index = 10;
let jump = 2;

for (;;) {
  // Write Your Code Here
  document.write(index + "<br>");

  if (index === (jump * jump))
    break;

  index-=2;

}


// Output
10
8
6
4
*/

/*
let friends = ["Ahmed", "Sayed", "Eman", "Mahmoud", "Ameer", "Osama", "Sameh"];
let letter = "a";

let count = friends.indexOf("Ahmed");
count++;

for (let i = friends.indexOf("Ahmed"); i < friends.length; ++i) {
    if (friends[i].startsWith(letter.toUpperCase()))
        continue;

    document.write(count++ + "=>" + friends[i] + "<br>");

}


// Output
"1 => Sayed"
"2 => Eman"
"3 => Mahmoud"
"4 => Osama"
"5 => Sameh"
*/

/*
let start = 0;
let swappedName = "elZerO";

for (let i = start; i < swappedName.length; ++i) {
    if (swappedName[i] >= 'a' && swappedName[i] <= 'z')
        document.write(swappedName[i].toUpperCase());

    else if (swappedName[i] >= 'A' && swappedName[i] <= 'Z')
        document.write(swappedName[i].toLowerCase());
}

document.write("<br>");

// Output
"ELzERo"
*/

/*
let start = 0;
let mix = [1, 2, 3, "A", "B", "C", 4];

let i = start;

for ( ; ; ) {
    i++; // 1
    
    if (typeof mix[i] === "number") {
        document.write(mix[i] + "<br>");
    }

    if (i === mix.length)
        break;
}


// Output
2
3
4
*/

/*
let friends = ["Ahmed", "Sayed", "Ali", 1, 2, "Mahmoud", "Amany"];
let index = 0;
let counter = 0;

counter++;

while (index < friends.length) {
    if (typeof friends[index] !== "number" && !(friends[index].startsWith('A')))
        document.write(counter++ + " => " + friends[index] + "<br>");

    index++;
}

// Output
"1 => Sayed"
"2 => Mahmoud"
*/
