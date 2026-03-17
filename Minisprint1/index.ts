// ES6 Methods

// 1. Array Methods

const numbers = [1, 2, 3, 4, 5];

console.log(numbers.find(num => num > 3));
//Returneaza primul element care indeplineste conditia

console.log(numbers.findIndex(num => num > 3));
//Returneaza indexul primului element care indeplineste conditia

console.log(numbers.includes(6));
//Verifica daca array-ul contine un anumit element

// 2. String Methods

    const email = "user.example.com";
    if(email.includes("@")){
        console.log("email valid");
    } else {
        console.log("email invalid");
    }
    // .includes() verifica daca string ul contine 
    // un anumit caracter/substring furnizat ca parametru

    const link="https://exemplu";
    const jpglink="https://exemplu.jpg";

    if(link.startsWith("https://") && jpglink.endsWith(".jpg")){
        console.log("linkuri valide");
    } else {
        console.log("linkuri invalide");
    }

    // StartsWith() si EndsWith() verifica daca string ul
    // incepe sau se termina cu un anumit substring furnizat ca parametru


    // 3. Object Methods- ES6 Classes

    // class Employee {
    //     constructor(nume, salariu, departament) {
    //         this.nume = nume;
    //         this.salariu = salariu;
    //         this.departament = departament;
    //     }
        //Trecere de la JS (deasupra) la TS (sub)
        //TS nu permite initializarea campurilor de tip any, spre deosebire de JS
    class Employee {
        nume: string;
        salariu: number     
        departament: string;
        
        constructor(nume: string, salariu: number, departament: string) {
            this.nume = nume;
            this.salariu = salariu;
            this.departament = departament;
        }
        getInfo() {
            console.log(`Nume: ${this.nume}, Salariu: ${this.salariu}, Departament: ${this.departament}`);
        }

    }

    const Employee1= new Employee("Cristi", 3000, "Interns");
    const Employee2= new Employee("Andrei", 3000, "Interns");
    const Employee3= new Employee("Teo", 5000, "IT");
    //Array de obiecte si metode specifice
    const Employees: Employee[] = [Employee1, Employee2, Employee3];
    
    //Iterare prin array si apelare metoda de afisare
    console.log("Informatii angajati:");
    Employees.forEach(e => e.getInfo());

    //Cautarea primului angajat din dep. IT
    console.log("Primul angajat din IT:");
    var EmployeeTemp=Employees.find(e => e.departament === "IT");
    if(EmployeeTemp){
        EmployeeTemp.getInfo();
    }

    Employees.forEach(e => {
        if(e.departament === "IT"){
            e.salariu += 1000;
        }   });
    
    //Exemplu de shallow copy folosind map
    Employees.map(e => {
        if(e.departament === "IT"){
            e.salariu += 1000;
        }   });
    //Exemplu de deep copy folosind map
    Employees.map(e => {
        if(e.departament === "IT"){
            return {...e, salariu: e.salariu + 1000};
        }
    });

    //In rezultate se vad doar doua incrementari ale salariului:
    //Prima de la itararea cu forEach, a doua de la map ul care face shallow copy
    
    console.log("Informatii angajati dupa marire salariu IT");
    Employees.forEach(e => e.getInfo());



// VAR LET CONST

var globalVar=5;
let globalLet=10;
const globalConst=15;
 {
    var x=1;
    let y=2;
    const z=3;

    globalVar=6; 
    globalLet=11;   //Ambele for functionareaza, deoarece var si let pot fi reasignate
    //               si sunt declarate global
    // globalConst=16; va genera eroare, deoarece const nu poate fi reasignat
    // let y=5;  let nu poate fi redeclarat in acelasi scope
    y=5;  //let poate fi reasignat, dar nu redeclarat

    // const z=6; const nu poate fi redeclarat in acelasi scope
    // z=6;  va genera eroare, deoarece const nu poate fi nici reasignat
}

x= 10;  //functioneaza, deoarece var poate fi reasignat
//        si are global scope
// console.log(y);  va genera eroare, deoarce let are
//                  block scope
// console.log(z);  va genera eroare, deoarece z este in block ul anterior
console.log(globalVar); 
console.log(globalLet); //Afisarea valorilor modificate pentru var si let