//JavaScript Provides predefined keywords to create getter and setter functions. These are get and set keywords followed by the function name.
class Employee{
    name;
    #salary;
    age;

    constructor(name, salary, age){
        this.name = name;
        this.#salary = salary;
        this.age = age;
    }
//creating a getter function for the private variable salary using the 'get' keyword.
    get salary() {
        return this.#salary;
    }
//creating a setter function for the private variable salary using 'set' keyword.
    set salary(num){
        if(typeof(num) !== 'number' || num < 0){
            console.log("Invalid Salary input");
            return;
        }
        this.#salary = num;
    }

}
//creating a new object of the class Employee.
const EMP1 = new Employee("Dave", 12345, 23);

/*When we define getter and setter functions using the get and set keywords, we don't have to use the usual function notation to call these functions, they can be used
like a variable.*/

//getting the salary 
console.log(EMP1.salary); //12345

//setting the salary
EMP1.salary = 234563;
console.log(EMP1.salary); //234563

//setting an invalid value -> returns "Invalid Salary input"
EMP1.salary = "waah";
console.log(EMP1.salary); //234563
