import { Component, OnInit, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-timer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './timer.html',
  styleUrl: './timer.css'
})
export class Timer implements OnInit {

  constructor(private zone: NgZone) {}

  time = "00:00:00";
  date = new Date();

  seconds = 0;
  minutes = 0;
  hours = 0;

  timerId: any;

  ngOnInit() {
    this.startTimer();
  }

  startTimer() {
    if (this.timerId) return;

    this.timerId = setInterval(() => {

      this.zone.run(() => {

        this.date = new Date();

        this.seconds++;

        if (this.seconds === 60) {
          this.seconds = 0;
          this.minutes++;
        }

        if (this.minutes === 60) {
          this.minutes = 0;
          this.hours++;
        }

        this.time =
          `${this.format(this.hours)}:${this.format(this.minutes)}:${this.format(this.seconds)}`;

      });

    }, 1000);
  }

  stopTimer() {
    clearInterval(this.timerId);
    this.timerId = null;
  }

  resetTimer() {
    this.stopTimer();
    this.seconds = 0;
    this.minutes = 0;
    this.hours = 0;
    this.time = "00:00:00";
    this.date = new Date();
  }

  format(value: number) {
    return value < 10 ? "0" + value : value;
  }

   timengOnInit() {
    this.timerId = setInterval(() => {
      this.date = new Date();   // UI updates every second
    }, 1000);
  }


  handleInput(event: any) {
    const inputValue = event.target.value;
    console.log("Input value:", inputValue);
  }   
  
}