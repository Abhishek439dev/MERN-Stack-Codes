class Employee{
    name;
    #salary;
    age;

    constructor(name, salary, age){
        this.name = name;
        this.#salary = salary;
        this.age = age;
    }

    get salary() {
        return this.#salary;
    }

    set salary(num){
        if(typeof(num) !== 'number' || num < 0){
            console.log("Invalid Salary input");
            return;
        }
        this.#salary = num;
    }

}

const EMP1 = new Employee("Dave", 12345, 23);

console.log(EMP1.salary);

EMP1.salary = 234563;
console.log(EMP1.salary);

EMP1.salary = "waah";
console.log(EMP1.salary);