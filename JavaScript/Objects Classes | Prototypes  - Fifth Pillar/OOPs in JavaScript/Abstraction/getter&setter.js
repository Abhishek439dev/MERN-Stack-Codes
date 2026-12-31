/*private variables cannot be accessed outside the class. The only way to access these variables is to create function which can return or set these values. These functions
are called as getter and setter functions.*/
class Employee{
    name;
    #salary; //this is a private variable
    age;

    constructor(name, salary, age){
        this.name = name;
        this.#salary = salary;
        this.age = age;
    }
//this is a getter function which once called returns the value of private variable salary.
    getSalary() {
        return this.#salary;
    }

//this is a setter function which once called, sets the passed value to the private variable.
    setSalary(num){
        //we can define logic in these functions so that only a valid value is assigned to the variable.
        //Here if the type of passed value is not same to number or that number is less than zero, stop the function.
        if(typeof(num) !== 'number' || num < 0){
            console.log("Invalid Salary input");
            return;
        }
        //if the value is valid then assign it.
        this.#salary = num;
    }

}
//creating a new object.
const EMP1 = new Employee("Dave", 12345, 23);

//calling the getSalary() function to print salary.
console.log(EMP1.getSalary());  //12345

//setting a new value to the private variable.
EMP1.setSalary(234565);
console.log(EMP1.getSalary());  //234565

//trying to add an invalid value. -> returns Invalid Salary input.
EMP1.setSalary("waah");
console.log(EMP1.getSalary()); //234565
