import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  mode: string = 'user';
  loading: boolean = false;

  // User Login
  userEmail: string = '';
  userPassword: string = '';

  // Admin Login
  adminUsername: string = '';
  adminPassword: string = '';

  apiUrl: string = 'http://localhost/mycanteen-api/';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  userLogin() {
    if (!this.userEmail || !this.userPassword) {
      alert('Please enter email and password');
      return;
    }

    this.loading = true;

    const formData = new FormData();
    formData.append('email', this.userEmail);
    formData.append('password', this.userPassword);

    this.http.post(this.apiUrl + 'login.php', formData)
      .subscribe({
        next: (res: any) => {
          console.log('Login response:', res);
          
          if (res.status === 'success') {
            // Save user data in localStorage
            localStorage.setItem('user', JSON.stringify(res.user));
            
            alert(`🎉 Welcome back, ${res.user.name}!`);
            this.router.navigate(['/home']);
          } else {
            alert(res.message || '❌ Login failed');
          }
          this.loading = false;
        },
        error: (err) => {
          console.error('Login error:', err);
          alert('❌ Server error. Please try again.');
          this.loading = false;
        }
      });
  }

  adminLogin() {
    if (!this.adminUsername || !this.adminPassword) {
      alert('Please enter admin username and password');
      return;
    }

    // Simple admin check (you can also create admin table later)
    if (this.adminUsername === 'admin' && this.adminPassword === 'admin123') {
      localStorage.setItem('admin', JSON.stringify({
        username: this.adminUsername,
        role: 'admin'
      }));
      
      alert('🎉 Admin login successful!');
      this.router.navigate(['/admin/dashboard']);
    } else {
      alert('❌ Invalid admin credentials');
    }
  }
}