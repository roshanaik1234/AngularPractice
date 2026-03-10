import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from './header/header';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, Header],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  currentSlide = 0;
  slides = ['assets/b3.jpg', 'assets/b4.jpg', 'assets/b2.avif'];

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }
}

