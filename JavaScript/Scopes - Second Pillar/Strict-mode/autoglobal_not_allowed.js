"use strict";

function study(){
    var student = "Abhishek";
    subject = "JavaScript";   //Auto globals not allowed.
}

study();

/* Output:
ReferenceError: subject is not defined
*/
