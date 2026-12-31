class Employee{
    name;
    #salary;
    age;

    constructor(name, salary, age){
        this.name = name;
        this.#salary = salary;
        this.age = age;
    }

    getSalary() {
        return this.#salary;
    }

    setSalary(num){
        if(typeof(num) !== 'number' || num < 0){
            console.log("Invalid Salary input");
            return;
        }
        this.#salary = num;
    }

}

const EMP1 = new Employee("Dave", 12345, 23);

console.log(EMP1.getSalary());

EMP1.setSalary(234565);
console.log(EMP1.getSalary());

EMP1.setSalary("waah");
console.log(EMP1.getSalary());