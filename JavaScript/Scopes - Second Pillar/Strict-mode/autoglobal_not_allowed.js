//In this program, we have used the strict-mode in the whole program. That's why we have written the statement "use strict"; at the top.
"use strict";

function study(){
    var student = "Abhishek";
    subject = "JavaScript";   //Auto globals not allowed. The variable without formal declarations is not allowed in strict mode.
}

//calling the function.
study();

/* Output:
ReferenceError: subject is not defined
*/
