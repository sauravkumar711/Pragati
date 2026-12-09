// Goal: Learn to write reusable JavaScript code.
// Run this practice file with: node func_and_scope.js
//
// Inside Adobe Campaign, the same rules apply.
// Use logInfo instead of console.log there.
// Declare variables with var, and declare functions with the function keyword.

// Topics:
// - Function declaration
// - Function expression
// - Parameters and arguments
// - Return statements
// - Local and global scope
// - Variable hoisting
// - Callback functions
// - Error handling basics

// Theory: A function is a reusable block of code that performs a specific operation.
// You write the steps once, give them a name, and call that name whenever you need those steps.
// A function can receive values, do work, and send one value back with return.


// ---------------------------------------------------------------------------
// 1. Function declaration
// ---------------------------------------------------------------------------
// A declaration starts with the word function, then the name, then parentheses.
// The steps sit between { and }.
// This name can be called from anywhere in this file, including above the declaration.
// Campaign scripts use this form for normal reusable functions.

console.log("--- 1. Function declaration ---");

function calculateSum(a, b) {
    var sum = a + b;
    return sum;
}
// console.log(calculateSum(100,10));
var result = calculateSum(100, 10);
console.log(result);


// ---------------------------------------------------------------------------
// 2. Parameters and arguments
// ---------------------------------------------------------------------------
// A parameter is the name in the definition. Here the parameters are a and b.
// An argument is the value you pass in the call. Here the arguments are 100 and 10.
// Order matters. The first argument goes into the first parameter.
// If you skip an argument, that parameter is undefined.
// Extra arguments are ignored.
// A number or a string is copied into the parameter.
// Changing the parameter does not change the variable that was used in the call.

console.log("--- 2. Parameters and arguments ---");

function describeCall(a, b) {
    console.log("first parameter: " + a);
    console.log("second parameter: " + b);
}

describeCall(100, 10);
describeCall(100); // undefined because the second parameter is not passed

function addOne(n) {
    n = n + 1;
    return n;
}

var age = 26;
var nextAge = addOne(age);
console.log("returned value: " + nextAge); // 27 because the parameter is passed by value
console.log("original age: " + age); // 26 because the parameter is passed by value


// ---------------------------------------------------------------------------
// 3. Return statements
// ---------------------------------------------------------------------------
// return sends a value back to the line that called the function.
// It also leaves the function immediately. Lines below return in that path do not run.
// A function with no return, or with return by itself, gives back undefined.
// Several return lines are normal when each one belongs to a different path.

console.log("--- 3. Return ---");

function describeScore(score) {
    if (score >= 75) {
        return "target";
    }
    return "skip";
    console.log("this line never runs");
}

function sayReady() {
    console.log("ready");
}

console.log(describeScore(80));
console.log(describeScore(40));
console.log(sayReady());


// ---------------------------------------------------------------------------
// 4. Function expression
// ---------------------------------------------------------------------------
// A function expression creates a function and stores it in a variable.
// The variable holds the function. You call it through that variable name.
// Use a declaration when you want a named function for the whole script.
// Use an expression when the function itself is a value you want to store or pass.
// The expression exists only after its line has run.

console.log("--- 4. Function expression ---");

var calculateProduct = function(a, b) {
    return a * b;
};

console.log(calculateProduct(100, 10));


// ---------------------------------------------------------------------------
// 5. Local scope and file scope
// ---------------------------------------------------------------------------
// A var declared inside a function is local. Only that function can use it.
// A var declared outside every function belongs to this whole file.
// Every function in the file can read it. Another file cannot.
// Node keeps that file-level var inside this file. It is not a true global.
// In a Campaign JavaScript activity, a top-level var belongs to that one activity.
// The next activity cannot see it. Store a value on vars to hand it forward.
// A function may read a file-level variable.
// If the function declares var with the same name, it gets its own separate variable.
// If it assigns to the name without var, it changes the file-level variable.
// Always declare your own variables with var.
// Forgetting var can create a real global in Campaign, and that leaks into other scripts.

console.log("--- 5. Scope ---");

var label = "file";

function showLocal() {
    var label = "local";
    var secret = "only this function can see this";
    console.log("inside the function: " + label);
    console.log(secret);
}

function readFileLabel() {
    console.log("read from inside: " + label);
}

function changeFileLabel() {
    label = "changed";
}

showLocal();
console.log("outside the function: " + label);
readFileLabel();
changeFileLabel();
console.log("after the function changed it: " + label);

function showInnerCanReadOuter() {
    var total = 110;

    function printTotal() {
        console.log("inner function sees total: " + total);
    }

    printTotal();
}

showInnerCanReadOuter();

// ---------------------------------------------------------------------------
// easy example of scope

console.log("--- 5.1 Scope ---");

var saurav = "good boy";

function add(a, b){
  var sum = a+b;
  
  if(sum > 5){
    let pragati = "naughty girl"; // let is only available within the if block
    console.log(pragati);
    pragati = "very naughty girl"; 
    console.log(pragati);
  }
  
  console.log(sum); // sum is available within the function
  console.log(saurav); // js will try to find saurav variable in the function scope, if not found, it will look for it in the global scope
}

console.log(add(3,3)); // 6


// ---------------------------------------------------------------------------
// 6. Variable hoisting
// ---------------------------------------------------------------------------
// Before a script runs, JavaScript records every var and function declaration in that script.
// A var is recorded as undefined. The assignment stays on its original line.
// Reading it before that line prints undefined. It does not throw.
// A function declaration is recorded in full, so a call above its line succeeds.
// A function expression is only a var until its assignment line runs.
// Calling it earlier fails, because undefined is not a function.
// Do not depend on hoisting. Declare the variable, then use it.

console.log("--- 6. Hoisting ---");

console.log("early call of a declaration: " + earlyAdd(2, 3));

function earlyAdd(a, b) {
    return a + b;
}

console.log("var before its assignment: " + hoistedNumber);
var hoistedNumber = 50;
console.log("var after its assignment: " + hoistedNumber);

try {
    earlyProduct(2, 3);
} catch (error) {
    console.log("expression called too early: " + error.message);
}

var earlyProduct = function(a, b) {
    return a * b;
};

console.log("expression after its line: " + earlyProduct(2, 3));


// ---------------------------------------------------------------------------
// 7. Callback functions
// ---------------------------------------------------------------------------
// A callback is a function you pass as an argument.
// The receiving function decides when to call it.
// The parameter holds the function. Parentheses on that parameter run it.
// Pass the function's name without parentheses.
// Parentheses would run it immediately and pass its return value instead.

console.log("--- 7. Callbacks ---");

function add(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

function calculate(a, b, operation) {
    return operation(a, b);
}

console.log(calculate(100, 10, add));
console.log(calculate(100, 10, multiply));


// ---------------------------------------------------------------------------
// 8. Error handling
// ---------------------------------------------------------------------------
// throw stops the function and reports a problem.
// try runs code that might throw.
// catch runs only when that code throws. error.message is the text you threw.
// finally runs afterward, whether the try succeeded or the catch ran.
// Without try, the error stops the whole file.
// In Campaign, an uncaught throw fails the workflow activity.
// logError also stops the activity. try and catch are how a script handles
// an expected problem and continues.

console.log("--- 8. Errors ---");

function divide(a, b) {
    if (typeof a !== "number" || typeof b !== "number") {
        throw new Error("Both values must be numbers");
    }
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}

function safeDivide(a, b) {
    var result;
    try {
        result = divide(a, b);
        console.log("result: " + result);
    } catch (error) {
        console.log("problem: " + error.message);
        result = undefined;
    } finally {
        console.log("division attempt finished");
    }
    return result;
}

safeDivide(10, 2);
safeDivide(10, 0);


// ---------------------------------------------------------------------------
// 9. End to end
// ---------------------------------------------------------------------------
// buildLabel declares the reusable steps, checks its arguments, and returns one string.
// safeLabel catches a bad call so the script can continue.
// applyLabel receives safeLabel as a callback and lets that function do the work.

console.log("--- 9. End to end ---");

function buildLabel(firstName, lastName) {
    if (firstName === undefined || lastName === undefined) {
        throw new Error("Both names are required");
    }
    var label = firstName + " " + lastName;
    return label;
}

function safeLabel(firstName, lastName) {
    try {
        return buildLabel(firstName, lastName);
    } catch (error) {
        return "invalid: " + error.message;
    }
}

function applyLabel(firstName, lastName, formatter) {
    return formatter(firstName, lastName);
}

console.log(applyLabel("Isabel", "Garcia", safeLabel));
console.log(applyLabel("John", undefined, safeLabel));

// The same functions in a Campaign JavaScript activity:
//
// function calculateSum(a, b) {
//     var sum = a + b;
//     return sum;
// }
// vars.total = calculateSum(100, 10);
// logInfo(vars.total);
//
// vars.total is what the next activity can read, as $(vars/@total).

