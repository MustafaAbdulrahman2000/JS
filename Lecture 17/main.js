/*
let ip = "2001:db8:3333:4444:5555:6666:7777:8888";

let regex = /\d{4}:\w{3}:\w{4}:\w{4}:\w{4}:\w{4}:\w{4}:\w{4}/ig;

console.log(ip.match(regex));
*/

/*
let specialNames = "Os10O OsO Os100O Osa100O Os1000 Os100m";

let regex = /[Os](\d+)?[O]/g;

console.log(specialNames.match(regex));
// Output
// ['Os10O', 'OsO', 'Os100O']
*/

/*
let phone = "+(995)-123 (4567)";

let regex = /\+\(\d{3}\)\-\d{3}\s\(\d{4}\)/g;

console.log(regex.test(phone));
*/

/*
let re = / https?:\/\/(?:[-\w]+\.)?([-\w]+)\.\w+(?:\.\w+)?\/?.* /i;

// https? :       protocol name (zero or one time).
// " : "  :       colon character.
// "\/ /\" :       // after protocol name.
// "?:" :         ?: in the query string.
// [-\w]+:        - followed by word character (one or more times).
// \.:           dot character.
//  (?:[-\w]+\.)?:  zero or one time.
// \w+:         one or more word characters.
// (?:\.w+)?:     (?:. followed by one or more word characters) zero or one time.
// /? :         / zero or one time.
// .* :         zero or more characters.     
*/

/*
let date1 = "25/10/1982";
let date2 = "25 - 10 - 1982";
let date3 = "25 10 1982";
let date4 = "25 10 82";

let re = /\d{2}(\/|\s-\s|\s)\d{2}(\/|\s-\s|\s)\d{2,4}/g; // Write Pattern Here

console.log(date1.match(re)); // "25/10/1982"
console.log(date2.match(re)); // "25 - 10 - 1982"
console.log(date3.match(re)); // "25 10 1982"
console.log(date4.match(re)); // "25 10 82"
*/

/*
let url1 = 'elzero.org';
let url2 = 'http://elzero.org';
let url3 = 'https://elzero.org';
let url4 = 'https://www.elzero.org';
let url5 = 'https://www.elzero.org:8080/articles.php?id=100&cat=topics';

let re = /(http:\/\/|https:\/\/)?(www\.)?\w+\.\w+(:\d{4}\/\w+\.\w+\?\w+\=\d+\&\w+\=\w+)?/g; // Write Your Pattern Here

console.log(url1.match(re));
console.log(url2.match(re));
console.log(url3.match(re));
console.log(url4.match(re));
console.log(url5.match(re));
*/
