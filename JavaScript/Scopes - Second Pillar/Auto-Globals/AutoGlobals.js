function study(){
    var student = "Abhishek";
    subject = "Javascript";
}

function printSubject (){
    console.log(`Hello I'm studying ${subject}`);
}


study();
printSubject();
console.log(subject);

/* 
This will throw error- ReferenceError: subject is not defined
printSubject();
console.log(subject);
study();

 */