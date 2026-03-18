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

//TYPESCRIPT TYPES AND INTERFACES

//Un type reprezinta un alias pentru un tip de date, care
//poate fi folosit pentru obiecte, dar si pentru tipuri primitive,
//uniuni sau tupluri

type functie = "Senior" | "Developer" | "Intern";
type departament= "IT" | "HR" | "Finance";  

//Interfetele definesc proprietatile si metodele pe care un obiect
//trebuie sa le aiba, fara sa ofere implementarea acestora, similar
//cu clasele abstracte sau interfetele din C++

interface EmployeeInterface {
    nume: string;
    salariu:number;
    pozitie:functie;
    email:string;
    getInfo():void;
    getName():string;
    getSalariu():number;
}
//Interfetele permit extinderea altor interfete (similar cu derivarea),
//dar nu permit implementarea de metode sau constructori, spre deosebire de clase

interface AdministratorInterface extends EmployeeInterface
{
    departament:departament;
}

//Interfetele permit merging, spre deosebire de type-uri

interface AdministratorInterface {
    employeeList: EmployeeInterface[];
    addEmployee(employee: EmployeeInterface): void;
}

//Clasele pot implementa interfete,
//oferind implementari corecte pentru toate proprietatile si metodele 
//definite in interfete + constructori pentru initializare

class EmployeeClass implements EmployeeInterface {
    nume: string;
    salariu: number;
    pozitie: functie
    email: string;

    constructor(nume: string, salariu: number, pozitie: functie, email: string) {
        this.nume = nume;
        this.salariu = salariu;
        this.pozitie = pozitie;
        this.email = email;
    }
    getInfo() {
        console.log(`Nume: ${this.nume}, Salariu: ${this.salariu}, Pozitie: ${this.pozitie}, Email: ${this.email}`);
    }
    getName(): string {
        return this.nume;
    }
    getSalariu():number{
        return this.salariu;
    }
}

class AdministratorClass implements AdministratorInterface {
    nume: string;
    salariu: number;
    pozitie: functie;
    email: string;
    departament: departament;
    employeeList: EmployeeInterface[];

    constructor(name: string, salary: number, position: functie, email: string, department: departament) {
        this.nume = name;
        this.salariu = salary;
        this.pozitie = position;
        this.email = email;
        this.departament = department;
        this.employeeList = [];
    }
    getInfo(): void {
        console.log(`Nume: ${this.nume}, Salariu: ${this.salariu}, Pozitie: ${this.pozitie}, Email: ${this.email}, Departament: ${this.departament}`);
        if(this.employeeList.length > 0){
            console.log("Lista angajatilor:");
        }
        for(let i=0; i<this.employeeList.length; i++){
            const emp = this.employeeList[i];
            if(emp){
            console.log(emp.getName());
        }
    }
    }
    addEmployee(employee: EmployeeInterface) {
        this.employeeList.push(employee);
    }
    getName(): string {
        return this.nume;
    }
    getSalariu():number{
        return this.salariu;
    }
}

const emp1= new EmployeeClass("Cristi", 3000, "Intern", "cristi@example.com");
const emp2= new EmployeeClass("Andrei", 3000, "Intern", "andrei@example.com");
const emp3= new EmployeeClass("Teo", 5000, "Developer", "teo@example.com");

const admin1=new AdministratorClass("Cristi S",7000, "Senior", "cristi.s@example.com", "IT");
admin1.addEmployee(emp1);
admin1.addEmployee(emp2);
admin1.addEmployee(emp3);

console.log("Informatii administrator:");
admin1.getInfo();


//SPREAD OPERATOR

//Exemplu de baza cu array
const fete=["Ana", "Maria", "Ioana"];
const baieti=["Dan", "Cristi", "Dragos"];
const studenti=[...fete,...baieti];
fete.push("Elena");
console.log("Studenti:", studenti);
//In array ul studenti nu apare "Elena", 
// deoarece spread operator creeaza o copie 
// a elementelor din array ul fete, iar 
// ulterior modificarea array ului fete 
// nu afecteaza array ul studenti

//Exemplu cu obiecte- folosind angajatii din exemplul anterior
const emp4={...emp3, nume: "Dragos", email: "dragos@example.com"};
console.log("Informatii angajat nou:");
console.log(emp4);
console.log("Informatii angajat vechi:");
console.log(emp3);
//Modificarile din copie nu afecteaza obiectul original

// Utilizare in functii pentru a permite nr variabil de parametri
function sum(...numbers: number[]): number {
    return numbers.reduce((acc, val) => acc + val, 0);
}
console.log("Suma:", sum(1, 2, 3, 4, 5));

//Shallow vs deep copy 

{
const admin2={...admin1, nume: "Daniela", email: "daniela@example.com"};
if(admin2.employeeList?.[0]){
    admin2.employeeList[0].nume="Alt Nume";
}

console.log(admin1.employeeList[0]?.nume); //Va afisa "Alt Nume", 
//deparece spread operator face un shallow copy, iar employeeList 
//este un array de referinte, asadar si admin1 si admin2 au 
//referinte la aceleasi obiecte

if(admin2.employeeList?.[0]){
    admin2.employeeList[0].nume="Cristi";
}
}
// DEEP COPY

const admin2=structuredClone(admin1);   
if(admin2.employeeList?.[0]){
    admin2.employeeList[0].nume="Alt Nume";
}

console.log(admin1.employeeList[0]?.nume); //Va afisa "Cristi",
console.log(admin2.employeeList[0]?.nume); //Va afisa "Alt Nume"
//In acest fel, modificarea din admin2 nu mai afecteaza admin1,
//deoarece sunt copiate inclusiv obiectele din employeeList, 
//nu doar referintele catre acestea

//ITERAREA PESTE UN OBIECT

Object.keys(emp1).forEach(key => {
console.log(key);
});

Object.values(emp1).forEach(value => {
    console.log(value);
});

Object.entries(emp1).forEach(([key, value]) => {
    console.log(`${key}: ${value}`);
});

// ARRAYS- ACCESSOR ITERATION AND MUTATOR METHODS

//Accessor Methods 
//Nu modifica array-ul, retureneaza o valoare sau un nou array

const EmployeeClassArray: EmployeeClass[] = [emp1, emp2, emp3];

console.log(EmployeeClassArray.indexOf(emp2)); 
//Returneaza indexul primului element egal cu emp2
console.log(EmployeeClassArray.lastIndexOf(emp2)); 
//Returneaza indexul ultimului element egal cu emp2

console.log(EmployeeClassArray.slice(0, 2)); 
//Returneaza un nou array cu elementele de la indexul 0 la 1 (2 nu este inclus)

console.log(EmployeeClassArray.map(emp => emp.getName()).join(", ")); 
//Returneaza un string format din elementele array-ului, separate de ,

//ITERATION METHODS
EmployeeClassArray.forEach(element => {
    element.salariu+=500;
});

EmployeeClassArray.filter(emp => emp.pozitie === "Developer").forEach(emp => console.log(emp.getName()));
//Returneaza un nou array cu angajatii care indeplinesc conditia

console.log(EmployeeClassArray.reduce((total, emp) => total + emp.salariu, 0));
//Returneaza o singura valoare din tot array-ul, in acest caz salariul total

//MUTATOR METHODS- modifica array-ul original

EmployeeClassArray.push(new EmployeeClass("Dragos", 4000, "Developer", "dragos@example.com"));
//Adauga un nou element in array

// EmployeeClassArray.pop();
//Sterge ultimul element din array

EmployeeClassArray.unshift(new EmployeeClass("Elena", 3500, "Intern", "elena@example.com"));
//Adauga un nou element la inceputul array-ului

EmployeeClassArray.splice(1,0,new EmployeeClass("Andreea", 3200, "Intern", "andreea@example.com"));
//Sterge 0 elemente de la indexul 1 si adauga un nou element

EmployeeClassArray.splice(1,1);
//Sterge 1 element de la indexul 1

EmployeeClassArray.sort((a,b)=> a.nume.localeCompare(b.nume));
//Sorteaza array-ul in functie de un criteriu

EmployeeClassArray.forEach(emp => console.log(emp.getName()));

//PROMISES AND CALLBACKS

//Callbacks- functii care sunt transmise ca argumente
//altor functii si care sunt apelate dupa ce o operatie s-a terminat

function descarcaPoza(url:string, callback:(data:string) => void){
    setTimeout(() => {
        const poza = `Poza descarcata de la ${url}`;
        callback(poza);
    }, 2000);
}

descarcaPoza("https://exemplu.com/poza.jpg", (rezultat) => {
    console.log(rezultat);
});

//Promises- obiecte care reprezinta succesul sau esecul unei
//operatii asincrone- alternativa la callbacks, care
//ofera o sintaxa mai clara si evita probleme atunci cand trebuie
//facute operatii asincrone in lant

//Promisiunile au 3 stari: pending, fullfilled si rejected

const descarcaPozaPromise = (url: string): Promise<string> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const poza = `Poza descarcata de la ${url}`;
            resolve(poza);
        }, 2000);
    });
};

//ASYNC AWAIT- sintaxa care permite scrierea de cod asincron
//Varianta cu async, await- sintaxa mai clara 

async function descarcaSiAfiseazaPoza(url: string) {
    try {
        const poza= await descarcaPozaPromise(url);
        console.log(poza);
    }
    catch (error) {
        console.error("Eroare la descarcarea pozei:", error);
    }
}

async function getUsers(){
    try {
        console.log("Se incarca datele:...");

        const raspuns= await fetch("https://jsonplaceholder.typicode.com/users");

        if(!raspuns.ok){
            throw new Error(`Eroare HTTP: Status: ${raspuns.status}`);
        }

        const users=await raspuns.json();
    
    console.log("Date primite cu succes:");
    users.forEach((user: { name: string; email: string; }) => {
        console.log(`${user.name}, ${user.email}`);
    }   );

}
    catch (error) {
        console.error("Eroare la incarcarea datelor:", error);
}   
    finally {
        console.log("Operatie finalizata.");
}
}

getUsers();

//CLOSURES

//Spre deosebire de class/interface, nu exista un cuvant cheie sau o
//sintaxaa specifica pentru closures, ci se creaza automat atunci 
//cand definim o functie in interiorul altei functii si folosim variabile
//din scope ul exterior 
//APLICABITATI: 
//1) Încapsularea datelor- putem crea variabile care nu pot fi accesate 
//din exterior, dar care pot fi manipulate prin intermediul unor functii,
//similar cu atributele private din clase

function creeazaCont(soldInitial: number, Employee: EmployeeClass) {
    let sold = soldInitial; 
    
    return{
        depune: function(suma: number) {
            if(Employee.salariu<suma){
                console.log("Fonduri insuficiente pentru depunere");
            }else{          
            sold += suma;
            Employee.salariu -= suma;
            console.log(`Depunere: ${suma}, Sold curent: ${sold}`);
        }
    },
        retrage:function(suma: number) {
            if(suma>sold){
                console.log("Fonduri insuficiente");
            } else {
                sold -= suma;
                console.log(`Retragere: ${suma}, Sold curent: ${sold}`);
            }
        },
        getSold: function() {
            console.log(`Angajat: ${Employee.getName()},Sold curent: ${sold}`);
        }
    }
}

const cont1=creeazaCont(0,emp1);

cont1.depune(500);
cont1.retrage(1000);
cont1.getSold();

// console.log(cont1.sold);//Nu functioneaza, deoarece sold e accesibile doar
//in scope ul functiei sau prin getter


//2) Functii factory- functii care returneaza alte functii

function calculatorBonusuri(comision: number) {
    return function(EmployeeClass: EmployeeClass): number {
        let bonus= EmployeeClass.getSalariu() * comision;
        console.log(`Bonus pentru ${EmployeeClass.getName()}: ${bonus}`);
        return bonus;
    }
}

const bonusAdmin= calculatorBonusuri(0.2);
const bonusIntern= calculatorBonusuri(0.1);

bonusAdmin(admin1);
bonusIntern(emp1);

