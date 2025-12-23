// 1 example
let person = {
    greet() {
        console.log("Hello from person!")
    }
};

let student = {
    name : "Priya Gour"
};

student.__proto__ = person;
student.greet();
console.log(student.name);

// 2) example
let person1 = {
    greet1() {
        console.log("Hello from person!");
        return "Hello From Person";
    }
};

let student1 = {
    name : "Sonu Gour"
};

student1.__proto__ = person1;
let greetMsg = student1.greet1();

console.log("Name:", student1.name);
document.getElementById('demo').innerHTML = 
greetMsg + "\nName: " + student1.name;

// 3) example
let person2 = {
  greet2() {
    console.log("Hello from person2");
  }
};

let student2 = {
  name: "Priya",
  greet2() {
    console.log("Hello from person2");
    console.log(this.name); // this → student
  }
};

student2.__proto__ = person;

student2.greet2();
