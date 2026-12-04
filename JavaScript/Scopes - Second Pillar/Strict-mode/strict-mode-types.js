function SloppyFun(){
    content = "Hey This function is in sloppy mode."  //This variable declaration is allowed.
    console.log(content);
}

function StrictFun(){
    "use strict";
    var work = "Hey this is a strict function.";   
    
    function Strict2(){
        sub = "This will not be allowed."           //This variable declaration is not allowed.
        return sub;
    }

    Strict2();
}

SloppyFun();
StrictFun();