// Goal: Learn to store a list of values, and to store named fields on one item.
// Run this practice file with: node 03_array_and_objects.js
//
// Inside Adobe Campaign, the same rules apply.
// Use logInfo instead of console.log there.
// Declare variables with var, and declare functions with the function keyword.
//
// An array is an ordered list. An object is one item with named fields.
// In a Campaign script, one recipient is often one object.
// Several recipients in the same script are an array of those objects.
// The database and QueryDef come in later parts. This file uses plain JavaScript only.

// Topics:
// - Create an array
// - Index and length
// - Change, push, and pop
// - Loop with for
// - Create an object
// - Read and write fields
// - Array of objects
// - Find one object
// - A function that changes an object
// - What vars can carry to the next activity


// ---------------------------------------------------------------------------
// 1. Create an array
// ---------------------------------------------------------------------------
// An array keeps values in order.
// Each position has an index. The first index is 0, then 1, then 2.
// Square brackets create the array. Commas separate the values.
// length is how many values are stored.
// The last index is length - 1.
// An index that does not exist gives undefined. It does not throw.

console.log("--- 1. Create an array ---");

var emails = ["isabel@example.com", "john@example.com", "mina@example.com"];

console.log(emails[0]);
console.log(emails[1]);
console.log("length: " + emails.length);
console.log("last index: " + (emails.length - 1));
console.log("missing index: " + emails[3]);


// ---------------------------------------------------------------------------
// 2. Change, push, and pop
// ---------------------------------------------------------------------------
// Assigning to an index replaces the value that is already there.
// push adds one value at the end and increases length by 1.
// pop removes the last value and returns it. length decreases by 1.
// The same array is updated. push and pop do not create a second list.

console.log("--- 2. Change, push, and pop ---");

emails[1] = "john.updated@example.com";
console.log("after change: " + emails[1]);

emails.push("nora@example.com");
console.log("after push, length: " + emails.length);
console.log("new last email: " + emails[emails.length - 1]);

var removedEmail = emails.pop();
console.log("popped: " + removedEmail);
console.log("length after pop: " + emails.length);


// ---------------------------------------------------------------------------
// 3. Loop with for
// ---------------------------------------------------------------------------
// A for loop visits every index from 0 up to, but not including, length.
// The header has three parts, separated by semicolons.
// Start: var i = 0. The first index.
// Keep going while: i < list.length. Stop once i reaches the length.
// After each visit: i = i + 1. Move to the next index.
// Use this loop for a list in a Campaign script.
// An empty array has length 0, so the body never runs.

console.log("--- 3. Loop ---");

function printEmails(list) {
    var i;
    for (i = 0; i < list.length; i = i + 1) {
        console.log(i + ": " + list[i]);
    }
}

printEmails(emails);
printEmails([]);


// ---------------------------------------------------------------------------
// 4. Create an object
// ---------------------------------------------------------------------------
// An object keeps named fields on one item.
// Curly braces create it. Each field is a name, a colon, and a value.
// Commas separate the fields.
// Dot reads a field when you know the name as you write the line.
// Brackets read a field when the name is stored in a variable.
// A missing field is undefined.

console.log("--- 4. Create an object ---");

var recipient = {
    firstName: "Isabel",
    lastName: "Garcia",
    email: "isabel@example.com",
    age: 34
};

// key value pair 

console.log(recipient.firstName);
console.log(recipient.lastName);

var fieldName = "email";
console.log(recipient[fieldName]);
console.log("missing field: " + recipient.city);


// ---------------------------------------------------------------------------
// 5. Change and add fields
// ---------------------------------------------------------------------------
// Assigning to a field that exists replaces its value.
// Assigning to a new name adds that field.
// A field can hold a string, a number, or another array.
// The object stays the same object. You are changing its fields.

console.log("--- 5. Change and add fields ---");

recipient.age = 35;
recipient.country = "Spain";
recipient.emails = ["isabel@example.com", "isabel.work@example.com"];

console.log("age: " + recipient.age);
console.log("country: " + recipient.country);
console.log("first extra email: " + recipient.emails[0]);


// ---------------------------------------------------------------------------
// 6. Array of objects
// ---------------------------------------------------------------------------
// Each element can itself be an object.
// recipients[0] is the first object. recipients[0].firstName is one field of it.
// The index chooses the object. The dot chooses the field.
// A loop can visit each object and read the same field name from each one.

console.log("--- 6. Array of objects ---");

var recipients = [
    { firstName: "Isabel", lastName: "Garcia", email: "isabel@example.com", country: "Spain" },
    { firstName: "John", lastName: "Singh", email: "john@example.com", country: "India" },
    { firstName: "Mina", lastName: "Costa", email: "mina@example.com", country: "Spain" }
];

console.log(recipients[0].firstName);
console.log(recipients[2].country);

function printRecipients(list) {
    var i;
    var person;
    for (i = 0; i < list.length; i = i + 1) {
        person = list[i];
        console.log(person.firstName + " (" + person.country + ")");
    }
}

printRecipients(recipients);


// ---------------------------------------------------------------------------
// 7. Find one object
// ---------------------------------------------------------------------------
// Walk the array until a field matches.
// return sends that object back and leaves the loop immediately.
// If the loop finishes with no match, return undefined.
// The caller must check for undefined before reading a field.
// Reading a field on undefined throws, and in Campaign that fails the activity.

console.log("--- 7. Find one object ---");

function findByEmail(list, email) {
    var i;
    for (i = 0; i < list.length; i = i + 1) {
        if (list[i].email === email) {
            return list[i];
        }
    }
    return undefined;
}

var found = findByEmail(recipients, "john@example.com");
var missing = findByEmail(recipients, "nobody@example.com");

if (found !== undefined) {
    console.log("found: " + found.firstName + " " + found.lastName);
}

if (missing === undefined) {
    console.log("missing email: no recipient");
}


// ---------------------------------------------------------------------------
// 8. A function that changes an object
// ---------------------------------------------------------------------------
// A number or a string is copied into the parameter.
// Changing that copy does not change the caller's variable.
// An array or an object works differently.
// The parameter receives the location of the same array or object.
// Changing a field, or using push, changes what the caller already has.
// Assigning a brand-new array to the parameter does not replace the caller's variable.
// The name inside the function then points at the new array. The caller still has the old one.
// There is still one object. The function does not get a second copy of its fields.

console.log("--- 8. Shared object ---");

function addCountry(person, country) {
    person.country = country;
}

var mina = { firstName: "Mina", email: "mina@example.com" };
addCountry(mina, "Spain");
console.log("country after the call: " + mina.country);

function addEmail(list, email) {
    list.push(email);
}

var shortList = ["isabel@example.com"];
addEmail(shortList, "john@example.com");
console.log("length after push inside the function: " + shortList.length);
console.log("second email: " + shortList[1]);

function replaceList(list) {
    list = ["replaced@example.com"];
    return list;
}

var otherList = replaceList(shortList);
console.log("caller still has: " + shortList[0]);
console.log("returned list has: " + otherList[0]);


// ---------------------------------------------------------------------------
// 9. End to end
// ---------------------------------------------------------------------------
// countByCountry walks the list and counts one matching field.
// labelFor reads two fields from one object and returns one string.
// The chosen email is a string. That string is what a later activity can receive.

console.log("--- 9. End to end ---");

function countByCountry(list, country) {
    var i;
    var count = 0;
    for (i = 0; i < list.length; i = i + 1) {
        if (list[i].country === country) {
            count = count + 1;
        }
    }
    return count;
}

function labelFor(person) {
    if (person === undefined) {
        return "no recipient";
    }
    return person.firstName + " " + person.lastName;
}

var spainCount = countByCountry(recipients, "Spain");
var chosen = findByEmail(recipients, "mina@example.com");

console.log("Spain count: " + spainCount);
console.log(labelFor(chosen));
console.log("email to carry forward: " + chosen.email);
console.log("empty list count: " + countByCountry([], "Spain"));

// The same steps in a Campaign JavaScript activity:
//
// var spainCount = countByCountry(recipients, "Spain");
// var chosen = findByEmail(recipients, "mina@example.com");
// if (chosen !== undefined) {
//     vars.email = chosen.email;
//     vars.spainCount = spainCount;
//     logInfo(labelFor(chosen));
//     logInfo(vars.email);
// }
//
// Keep the array inside this activity.
// vars can carry a string or a number to the next activity.
// The next activity reads $(vars/@email) and $(vars/@spainCount).
// It does not receive the recipients array as a list it can loop over.
