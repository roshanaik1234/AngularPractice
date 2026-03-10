import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './login/login';
import { Header } from './header/header';
import { Counter } from './counter/counter';
import { Timer } from './timer/timer';
import { Dashboard } from "./dashboard/dashboard";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Timer, Dashboard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('my-app');
  name = 'Roshan Naik';

  sum = (a: number, b: number) => a + b;
  subtract = (a: number, b: number) => a - b;
  multiply = (a: number, b: number) => a * b;
  divide = (a: number, b: number) => a / b;
  cal = (a: number, b: number) => {
    const sum = this.sum(a, b);
    const subtract = this.subtract(a, b);
    const multiply = this.multiply(a, b);
    const divide = this.divide(a, b);
    return `Sum: ${sum}, Subtract: ${subtract}, Multiply: ${multiply}, Divide: ${divide}`;
  };

  // checktype = (value: unknown) => {
  //   if (typeof value === 'number') {
  //     return `The value ${value} is a number.`;
  //   } else if (typeof value === 'string') {
  //     return `The value "${value}" is a string.`;
  //   }
  // };

  checktype = (value: number | string): string => {
  if (typeof value === "number") {
    return `The value ${value} is a number.`;
  }
  return `The value "${value}" is a string.`;
};

// check data type og some expample
// check Number

// error: if we assign string to number it will give error


// number type and string
// NumberDemo=5
// NumberDemo:number="eoss" // error: Type 'string' is not assignable to type 'number'.
NumberDemo:number=5;
calldemo(){
  // this.NumberDemo=""; // error: Type 'string' is not assignable to type 'number'.
  this.NumberDemo=10;
}

// any type
// AnyDemo:any=5;
// AnyDemo:any="string value";
// AnyDemo:string="string value";
// AnyDemo:boolean=true;
// AnyDemo:object={name:"Roshan",age:30};
// AnyDemo:pointerObject={name:"Roshan",age:30}; 
// pinterobject is used to click on the object and see the properties of the object in the console
// AnyDemo:Event={type:"click",target:document.body}; // Event is a built-in type in TypeScript that represents an event that occurs in the DOM (Document Object Model). It has properties like type, target, etc. that provide information about the event.
AnyDemo:object=[1,2,3,4,5];


demo(){
  console.log(typeof(this.AnyDemo)); // output: object (arrays are of type object in JavaScript)
  this.AnyDemo={};
  // console.log(typeof this.AnyDemo); // output: object (null is of type object in JavaScript)
  // return this.AnyDemo;
}

// calldemo1(){
//   this.AnyDemo="string value";
//   console.log(typeof(this.AnyDemo)); // output: string
//   this.AnyDemo=10;
//   console.log(typeof this.AnyDemo); // output: number
//   this.AnyDemo=true;
//   console.log(typeof this.AnyDemo); // output: boolean
//   this.AnyDemo={name:"Roshan",age:30};
//   console.log(typeof this.AnyDemo); // output: object
//   this.AnyDemo=[1,2,3,4,5];
//   console.log(typeof this.AnyDemo); // output: object (arrays are of type object in JavaScript)
//   this.AnyDemo=null;
//   console.log(typeof this.AnyDemo); // output: object (null is of type object in JavaScript)
//   return this.AnyDemo;
// }




}
