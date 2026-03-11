import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-loging',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-loging.html',
  styleUrls: ['./user-loging.css']
})
export class UserLoging {

  username: string = '';
  password: string = '';
  userData: any[] = [];
  user: string = '';
  dummyuser: string = 'dummy';

  ngOnInit() {
    this.getUsers();
  }

  async getUsers() {
    try {

      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      const data = await response.json();

      this.userData = data;

      if (this.userData.length > 0) {
        this.user = this.userData[1].name;
      }

    } catch (error) {
      console.error("API Error:", error);
    }
  }

  async HandelSubmit() {

    const body = {
      username: this.username,
      password: this.password
    };

    try {

      const response = await fetch('https://example.com/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await response.json();
      console.log("API Response:", data);

    } catch (error) {
      console.error("API Error:", error);
    }
  }

}