/*
Strict mode is of two types, we can use strict mode in complete program or in specific parts of program.
In this program, we have used strict mode in specific parts not the complete program.
*/

//This function is in non-strict or sloppy mode.
function SloppyFun(){
    content = "Hey This function is in sloppy mode."  //This variable declaration is allowed.
    console.log(content);
}

//This complete function and the nested function Strict2 are in strict mode.
function StrictFun(){
    "use strict";       //statement written under the function which we want to make in strict-mode.
    var work = "Hey this is a strict function.";   

    //nested-function
    function Strict2(){
        sub = "This will not be allowed."           //This variable declaration is not allowed.
        return sub;
    }

    //calling the nested function.
    Strict2();
}

//calling the functions.
SloppyFun();
StrictFun();

//Error will not occur until the specific line having the error-prone code executes, thus it is necessary to call the functions to test.
//Same with the auto-globals, if the variable (without formal declaration) is not executed, it will not be assigned with the global scope (in noraml mode) or 
//it will not throw reference error (in strict-mode).
