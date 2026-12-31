/*Access Modifiers are used to change the visibility or access of certain code elements outside the class. These elements generally contain important information which 
should not be allowed to access and manipulate easily. 
In javascript, there are only two types of Access modifiers i) Public which is the default and ii) Private which can be apply on an element using the #. 
*/
class Employee{
    name;
    #salary;  //this variable is private.
    age;

    print(){
        console.log(this);
    }

    constructor(name, salary, age){
        this.name = name;
        this.#salary = salary;
        this.age = age;
    }
}

const EMP1 = new Employee("Dave", 12345, 23);

EMP1.name = "Micheal";
//We don't get access to the private variables without getter or setter functions. Hence, these variables don't print while printing the whole object.
console.log(EMP1); //Employee { name: 'Micheal', age: 23 }

//if we try to override the private variables using the dot(.) operator on object. It will create a new key-value pair but won't override the private variable.
EMP1.salary = 50000;
console.log(EMP1); //Employee { name: 'Micheal', age: 23, salary: 50000 }  -> here the salary variable is different than the private salary variable.

// -> We can't update the private variable using the # like this as private variables are not accessible outside the class and it will throw error.
// EMP1.#salary = 343464;    
// console.log(EMP1.#salary);

//if we print the object using a function declared inside the class. It still won't print the private variable. 
EMP1.print();  //Employee { name: 'Micheal', age: 23, salary: 50000 } -> here the salary variable is different than the private salary variable.
