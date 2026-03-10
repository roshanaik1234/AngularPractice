import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {

  count=0;
increment=()=>{
  if(this.count>=0){
  this.count++;
  }else{
    alert("Count cannot be negative");
  }
}
decrement=()=>{
  if(this.count>0){
 this.count--;
  }else{
    alert("Count cannot be negative");
  }
}
}
