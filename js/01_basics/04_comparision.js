// console.log(2 > 1);
// console.log(2 >= 1);
// console.log(2 < 1);
// console.log(2 == 1);
// console.log(2 != 1);

// console.log("2" > 1); // => true
// console.log("02" > 1); // => true

/* Note: Always when comparing keep in mind that datatypes should always be same */

console.log(null > 0); //=> false
console.log(null == 0); // => false Note:(when comparing equal operator in js it converts null to 0 or sometimes NAN)
console.log(null >= 0); => true

console.log(undefined >= 0);
console.log(undefined > 0);
console.log(undefined == 0);

/*When always comparing undefined it will return false */

// === (strict check => it strictly check values and their datatypes also)

// console.log("2" === 2); => it will always return not equal as it will check it datatypes also and first number is a string