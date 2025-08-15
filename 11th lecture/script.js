// try catch concept

let a = 5;
let b = 10;
console.log("a = ", a);
console.log("b = ", b);
console.log("a + b = ", a+b);
console.log("a + b = ", a+b);
try {
    console.log("a + b = ", a+c);

}catch(err) {
    console.log(err);
}
console.log("a + b = ", a+b);
console.log("a + b = ", a+b);
console.log("a + b = ", a+b);
console.log("a + b = ", a+b);
console.log("a + b = ", a+b);













// Homework problem solved here


// let data = "Secret information";
// class User {
//     constructor(name, email){
//         this.name = name;
//         this.email = email;
//     }

//     viewData() {
//         console.log("Data = ", data);
//     }
// }

// class Admin extends User {
//     constructor(name, email){
//         super(name, email);
//     }
//     editData() {
//         data = "New edited data";
//     }
// }

// let student1 = new User("Aman", "aman@gmail.com");
// let student2 = new User("Shalu", "Shalu@gmail.com");

// let admin1 = new Admin("Surbhi", "surbhikkr@gmail.com");






// class Person {
//     constructor() {
//         console.log("Parent constructor startd.");
//         this.species = "Homo species";
//         console.log("Parent constructor Ended.");
//     }
//     eat() {
//         console.log("Eat");
//     }

//     // sleep() {
//     //     console.log("Sleep");
//     // }

//     // work() {
//     //     console.log("Do Nothing");
//     // }
// }

// class Engineer extends Person{
//     constructor(branch) {
//         console.log("Child constructor startd.");
//         super();    // to invoke parent class constructo
//         this.branch = branch;
//         console.log("Child constructor Ended.");
//     }
//     work() {
//         console.log("Solve Problems, built something");
//     }
// }

// let engObj = new Engineer("Chemical engg");




// class Parent {
//     hello() {
//         console.log("Hello");
        
//     }
// }

// class Child extends Parent {

// }

// let obj = new Child();







// class ToyotaCar{

//     constructor(brand, mileage) {
//         console.log("Create new object");
//         this.brand = brand; 
//         this.mileage = mileage;
//     }

//     start() {
//         console.log("Start");
//     }

//     stop() {
//         console.log("Stop");
//     }

//     setBrand(brand) {
//         this.brandName = brand;
//     }
// };

// let fortuner = new ToyotaCar("Fortuner", 10);
// console.log(fortuner);
// let lexus = new ToyotaCar("Lexus", 12);
// console.log(lexus);






// const employee = {
//     calTax() {
//         console.log("Tax is now 10%");
        
//     },
// };

// const karanArjun = {
//     salary : 50000,
//     calcTax() {
//         console.log("Tax rate is 20%");
        
//     }
// };

// karanArjun.__proto__ = employee; 







// const student = {
//     name : "Alice Nova",
//     marks : 43.65,
//     printMarks: function () {
//         console.log("Marks : ", this.marks);
        
//     }
// }