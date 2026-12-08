// Topics:
// No.	Topic	What you'll learn
// 1	Introduction	What JavaScript is and how it executes
// 2	Variables	var, let, const
// 3	Data types	String, Number, Boolean, Null, Undefined
// 4	Operators	Arithmetic, comparison, logical
// 5	Conditions	if, else, else if, switch
// 6	Loops	for, while, do-while
// 7	Arrays	Store multiple values
// 8	Strings	Manipulate text



// In JavaScript, variables are used to store data.
// There are three ways to declare a variable:
// var, let, const

// var is the old way to declare a variable. It is deprecated and should not be used.
// let is the new way to declare a variable. It is recommended to use let instead of var.
// const is the new way to declare a variable. It is recommended to use const instead of let.

//  var is deprecated and you should use let and const. For Campaign scripts, use var. Adobe’s own examples use var



function declareVariables() {
    if (true) {
        var a = "I leak outside the block";
        let b = "I stay inside the block";
    }
    console.log(a);
    console.log(b); // it will throw an error because b is not defined outside the block
}

// declareVariables();

// var firstName = "saurav";
// var age = 26;
// var isClient = true;
// console.log(firstName + " is " + age + " years old and is a client: " + isClient);

// ==
var a = 5;
var b = "5";

console.log(a == b); // true because the value is the same
console.log(a === b); // false because the type is 
// == only checks the value not the type
// === checks the value and the type
// !== checks the value and the type

console.log(a + b); // 55 because the value is the same
console.log(a + Number(b)); // 10 because the value is the same

