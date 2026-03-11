import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from './header/header';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, Header],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {}