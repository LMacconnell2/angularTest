import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Required for [(ngModel)]
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  private http = inject(HttpClient);

  // Form data
  loginData = { username: '', password: '' };
  isLoggedIn = false;
  errorMessage = '';

  onLogin() {
    this.http.get<any>('assets/login.json').subscribe(data => {
      const user = data.users.find((u: any) => 
        u.username === this.loginData.username && 
        u.password === this.loginData.password
      );

      if (user) {
        this.isLoggedIn = true;
        this.errorMessage = '';
        alert('Success! You are logged in.');
      } else {
        this.errorMessage = 'Invalid username or password.';
      }
    });
  }
}
