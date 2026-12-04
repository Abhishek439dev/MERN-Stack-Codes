function study(){
    var student = "Abhishek";
    subject = "Javascript";   //this variable is declared without formal declaration.
}

function printSubject (){
    console.log(`Hello I'm studying ${subject}`);
}


study();   // -> This function runs, the formal declaration variables in it (student) are created in the memory, the subject variable is also created but assigned global scope.
printSubject();        // -> when this function runs, it looks for the 'subject' variable in its own scope first and then moves to the global scope and finds it there.
console.log(subject);  // -> this line also finds the subject variable in the global scope.

/* 
This below code will throw error- ReferenceError: subject is not defined
printSubject();   -> because in this line we are trying to access the subject variable which is not yet created as he function study() has not been called.
console.log(subject);  -> Here also we are trying to access the subject variable which is not created yet.
study();    -> As this function is called at the end, its variables will not be created and throw a reference error.

 */
