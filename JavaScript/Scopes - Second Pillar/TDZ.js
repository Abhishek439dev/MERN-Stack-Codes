/* Temporal Dead Zone: It is the zone present before the declaration of a variable using let or const in which that variable is not accessible. 
Just like var, variables declared using let and const are also hoisted to the top of their block scope during the memory creation phase, but the variables declared
using let or const remain uninitialized until the execution reaches the actual declaration line. Hence, accessing these variables before their declaration line
leads to ReferenceError.
In case of var declared variables, the hoisted variables are initialized with 'undefined' instead of their actual value but accessing such a variable does not throws
an error.
*/
console.log(subject);          //Accessing var declared variable before its declaration -> undefined
    
var subject = "JavaScript";   

console.log(student);         //Accessing let declared variable before its declaration -> ReferenceError (The program execution stops here.)
//Below code won't execute.
let student = "Abhishek";    //this will be accessible only post-declaration (after this line).

//In case of const as well ReferenceError will be thrown.
console.log(uni);             //Accessing const declared variable before its declaration -> ReferneceError

const uni = "MUJ";           //this will be accessible only post-declaration (after this line).


