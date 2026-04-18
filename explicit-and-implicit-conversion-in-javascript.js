/*

Part 1: Debugging Challenge
The JavaScript code below contains intentional bugs related to type conversion.
Please do the following:
  - Run the script to observe unexpected outputs.
  - Debug and fix the errors using explicit type conversion methods like  Number() ,  String() , or    Boolean()  where necessary.
  - Annotate the code with comments explaining why the fix works.

Part 2: Write Your Own Examples
Write their own code that demonstrates:
  - One example of implicit type conversion.
  - One example of explicit type conversion.

  *We encourage you to:
Include at least one edge case, like NaN, undefined, or null .
Use console.log() to clearly show the before-and-after type conversions.

*/


let result = "5" - 2;//converts "5" into number automatically
console.log("The result is: " + result);// 3

let isValid = Boolean("false");//false is truthy
if (isValid) {
    console.log("This is valid!");// true
}

let age = "25";
let totalAge = Number(age) + 5;//Number() function is used to convert string into number
console.log("Total Age: " + totalAge);// 30

console.log("5" * "2");// 10 - Example for Implicit type conversion

let num = null;
console.log(Boolean(num));// false - Example for Explicit type conversion
