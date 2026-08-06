// class in java script

// class Car {
//     constructor(brandName,model,price){
//         this.brandName = brandName;
//         this.model = model;
//         this.price = price;
//     }
//     displayInfo = () => {
//         console.log(`Car brandName : ${this.brandName}, model : ${this.model}, price : ${this.price}`)
//     }
// }
// const myCar = new Car("Toyota","Fortuner","130 lac")
// myCar.displayInfo();


// Objects

// const person = {
//     name: 'John',
//     age: 29,
//     greet: function () {
//         console.log(`Hello , My name is ${this.name} and I'm ${this.age} years old`)
//     }
// }
// person.greet()


// Encapsulation

// class Counter {
//     constructor() {
//         let count = 0;  // privete number (just write inside constructer)

//         this.increment = () => {
//             count++;
//             console.log(count)
//         }

//         this.decrement = () => {
//             count--;
//             console.log(count)
//         }
//     }
// }

// const counter1 = new Counter();
// counter1.increment();
// counter1.increment();
// counter1.decrement();

//  Inheritense

// class Animal {
//     constructor(name) {
//         this.name = name;
//     }
//     speak = () => {
//         console.log(`${this.name} makes a sound`);
//     }
// }
// class Dog extends Animal {
//     display = () => {
//         console.log('dog wala sound')
//     }
// }

// const dog = new Dog('Boddy');

// dog.speak()
// dog.display()


// // Polymarphisam

// // HBL (Habib Bank Limited)
// class HBL {
//     rateOfInterest(){
//         return 0.04   //4%
//     }
// }

// // ABL (Alied Bank Limited)
// class ABL {
//     rateOfInterest(){
//         return 0.05   // 5%
//     }
// }
// // SBP (State Bank Of Pakistan)
// class SBP {
//     rateOfInterest(){
//         return 0.06   // 6%
//     }
// }

// function calculateInterest(bank){
//     const interestRate = bank.rateOfInterest();
//     console.log(`Interest Rate for ${bank.constructor.name}:${interestRate * 100}%`)
// }

// // Creating instances of different banks
// const hblBank = new HBL();
// const ablBank = new ABL();
// const sbpBank = new SBP();

// // Calling the function with differents banks 
// calculateInterest(hblBank)
// calculateInterest(ablBank)
// calculateInterest(sbpBank)


// Abstract class representing a Shape
class Shape {
    calculateArea(){
        // Default implementation returns 0
        return 0
    }
}

// Concrete subclass representing a Rectangle 
class Rectangle extends Shape {
    constructor(width,height){
        super();
        this.width=width;
        this.height=height;
    }
    calculateArea(){
        return this.width * this.height;
    }
}

// Concrete subclass representing a Circle
class Circle extends Shape {
    constructor(radius){
        super();
        this.radius=radius;
    }
    calculateArea(){
        return Math.PI * this.radius ** 2;
    }
}

// Creating instances of shapes and calculating their areas
const rectangle = new Rectangle(5,3);
const circle = new Circle(4);

console.log("Area of rectangle:", rectangle.calculateArea());
console.log("Area of circle:", circle.calculateArea().toFixed(2))