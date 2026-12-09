
console.log("mahenoor");

// CONSTANTS
const accountId = 14453;

// let: value can be changed
let accountEmail = "abc@gmail.com";

// var: older way of declaring variables
var accountPassword = "12345";

// Always declare variables
let accountCity = "Jaipur";

// Declared but no value assigned
let accountState;

// Changing values
accountEmail = "xyz@gmail.com";
accountPassword = "abc123";
accountCity = "Maharashtra";

// Cannot change const value
// accountId = 2;

// Display all values in table
console.table([
    accountEmail,
    accountCity,
    accountPassword,
    accountId,
    accountState
]);
