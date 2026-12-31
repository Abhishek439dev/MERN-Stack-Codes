class Employee{
    name;
    #salary;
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
console.log(EMP1); //Employee { name: 'Micheal', age: 23 }

EMP1.salary = 50000;
console.log(EMP1); //Employee { name: 'Micheal', age: 23, salary: 50000 }

// EMP1.#salary = 343464;
// console.log(EMP1.#salary);

EMP1.print();
