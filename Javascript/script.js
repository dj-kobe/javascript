// Single line comment

/*
Multi-line comment
*/

// What is JavaScript? - (Functional and dynamic Programming Language)


// Variables in JavaScript
//Variables are containers for storing data values
//data types in JavaScript: String, Number, Boolean, Null, Undefined, Symbol and Object

// Declaring variables
var name = "Mojalefa"; // String can be accessed globally and locally
let _age = 24; // Number can be accessed locally
const surname = "Maarman"; // String cannot be accessed globally and locally, it is a constant value that cannot be changed
surname = "Maarman"; // This will throw an error because we cannot reassign a value to a constant variable
let isEligible = true; // Boolean

console.log(_age); // Output: 24
console.log(name); // Output: Mojalefa
console.log(surname); // Output: Maarman
console.log(isEligible); // Output: true


//javascript operators
 //assiginment operator
 let z = 50; // assiginment operator
 z += 5; // z = z + 5
z -= 4; // z = z - 4
z *= 2; // z = z * 2
console.log(z); // Output: 102

//Arithmetic operators
 // +, -, *, /, %, ++, --

 let y = 20; //assignment operator
 let x = 50; //assignment operator
 let b = 5 + 10; // Addition expression
 let c = y + "45"; // String concatenation expression

 let sum = y + x; // Addition expression
 let a = (100+50) * 3; // Parentheses and multiplication expression
 console.log(sum); // Output: 70
 console.log(a); // Output: 450
 console.log(b); // Output: 15
    console.log(c); // Output: 2045

    //Declaring without assigning a value
    let e ;
    console.log(e); // Output: undefined

    //comparison operators
    // ==, ===, !=, !==, >, <, >=, <=

      let num1 = 10 == 10; // Equality operator (loose equality)
      let num2 = 10 == "10"; // Loose equality operator
      let num3 = 10 === "10"; // Strict equality operator
      let num4 = "mojalefa@gmail.com" != "mojalefa@gmail.com"; // Inequality operator
      let num5 = 5 >= 4; // Greater than operator
      let num6 = 5 >= 5; // Greater than operator


      console.log(num1); // Output: true
      console.log(num2); // Output: true
      console.log(num3); // Output: false
      console.log(num4); // Output: false
      console.log(num5); // Output: true
      console.log(num6); // Output: true