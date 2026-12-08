//  Primitive (call by value)

/* Call by Value : Call by Value means when you send a variable to a function, the function receives a separate copy of that variable's value, not the original variable.

So, if the function changes the value, it only changes its copy. The original variable remains unchanged. 



*/ 

//  7 types : String, Number, Boolearn, null (empty not 0), undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

// const bigNumber = 3456543576654356754n



// Reference (Non primitive) (call by refrence)

/*
Call by Reference means when you pass a variable to a function, the function gets access to the original variable instead of receiving a separate copy.

So, if the function changes the value, the original variable also gets changed.

*/



// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];
let myObj = {
    name: "hitesh",
    age: 22,
}

const myFunction = function(){
    console.log("Hello world");
}

console.log(typeof anotherId);

// https://262.ecma-international.org/5.1/#sec-11.4.3