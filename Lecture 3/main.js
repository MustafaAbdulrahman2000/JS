/*
    // Replace ? With Arithmetic Operators
    console.log(10 * 20 + 15 % 3 + 190 + 10 - 400); // 0
    
    // Possibilities:
            1. number % number = 0.
            2. 0 / number = 0. 
            3. number - number = 0.
            4. -number + number = 0
*/

/*
    let num = 3;

    // Solution One
    console.log(num + num); // 6

    // Solution Two
    console.log(num * num - +true - +true - +true); // 6

    // Soultion Three
    console.log(num * num - num); // 6

    // Soultion Four
    console.log(++num * --num / --num ); // 6

    // Solution Five
    console.log(++num * num * --num / ++num ); // 6

    // Solution Six
    console.log(num ** --num - ++num); // 6

    // posibilities 

        1. 3 + 3 = 6.
        2. 3 * 2 = 6.
        3. 9 - 3 = 6.
        4. 13 % 7 = 6.
        5. 18 / 3 = 6.
        6. 3 ** 2 - 3 = 6.
*/

/*
    let num = "10";
    let temp1 = +true;
    let temp2 = +true + +true + +true + +true;

    // Solution One
    console.log(+num + +num); // 20

    // Solution Two
    console.log(++temp1 * +num); // 20

    // Solution Three
    console.log(temp2 * +num / temp1); // 20

    // Solution Four
    console.log(+num + --num + --temp1); // 20

    // Solution Five
    console.log(++temp2 ** ++temp1 - temp2); // 20


        Possibilities:
            1. 10 + 10 = 20.
            2. 10 * 2 = 20.
            3. 40 / 2 = 20.
            4. 10 + 9 + 1 = 20
            5. 25 - 5 = 20.
*/

/*
    let points = 10;

    // Write Your Code Here

    console.log(++points + +true + +true); // 13

    // Write Your Code Here

    console.log(--points - +true - +true); // 8;
*/