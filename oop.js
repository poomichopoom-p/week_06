// Building a project using Object-Oriented Programming (OOP) is like building with LEGO:
// you define the "molds" (Classes) and then snap together the "bricks" (Objects).

// We’ll build a Virtual Zoo starting from a simple object and evolving into
// a full implementation using Encapsulation, Inheritance, and Polymorphism.
class Animal {
  constructor(name, species) {
    this.name = name;
    this.species = species;
    this._hunger = 50;
  }

  makeSound() {
    console.log(`${this.name} makes a sound...`);
  }

  eat() {
    this._hunger -= 10;
    console.log(
      `${this.name} the ${this.species} ate. Hunger is now ${this._hunger}`,
    );
  }
  // changeName(name){
  //   console.log(`$(this.name)`)
  // }

  changeName(newName,) {
    const oldName = this.name
    this.name = newName;
 console.log(`New name:${this.name}, old name: ${oldName}`)
}
}


const leo = new Animal("Leo", "Lion");

// const winston = new Animal("winston", "cat");

class Mammal extends Animal {
  constructor(name, species, furColor, sex, age) {
    super(name, species);
    this.furColor = furColor;
    this.sex = sex;
    this.age = age;
  }

  makeSound() {
    if (this.sex === "male") {
      console.log(`${this.name} the ${this.species} growls.`);
    } 
      else if (this.sex === "female") {
      console.log(`${this.name} the ${this.species} purrs.`);
     } 
     else {
      console.log(`${this.name} the ${this.species} meowss.`);
     }
    }
  }



const winston = new Mammal("Winston", "cat", "gray", "gay", 10);
winston.makeSound();

winston.changeName("Jonh")

