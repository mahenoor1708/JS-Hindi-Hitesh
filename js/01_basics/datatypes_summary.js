//  Primitive (call by value)

/* Call by Value : Call by Value means when you send a variable to a function, the function receives a separate copy of that variable's value, not the original variable.

So, if the function changes the value, it only changes its copy. The original variable remains unchanged. 
*/ 

//  7 types : String, Number, Boolearn, null (empty not 0), undefined, Symbol, BigInt

/* NOTE : 

Q : Is Javascript dynamically typed language or statically?  
Ans:

*/

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')  
const anotherId = Symbol('123')

console.log(id === anotherId); // => false

 const bigNumber = 3456543576654356754n //=> as soon as we add char it becomes BigInt



// Reference (Non primitive) (call by refrence)

/*
Call by Reference means when you pass a variable to a function, the function gets access to the original variable instead of receiving a separate copy.

So, if the function changes the value, the original variable also gets changed.

*/



// Array, Objects, Functions (usually typeof is object)

const heros = ["shaktiman", "naagraj", "doga"];
/* let myObj declaring in variable , Declaring in curly braces in an object */
let myObj = {
    name: "hitesh",
    age: 22,
}

/* Simple Function */

const myFunction = function(){
    console.log("Hello world");
}

console.log(typeof anotherId);

console.log(typeof myFunction); // => function (object) or obejct function


console.log(typeof outsideTemp); // => object ()

console.log(typeof bigNumber); // => bigint ()

/* */

// https://262.ecma-international.org/5.1/#sec-11.4.3