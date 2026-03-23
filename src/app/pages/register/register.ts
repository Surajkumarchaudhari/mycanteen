import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
// Remove this line: import { trigger, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
  // Remove animations array completely
})
export class RegisterComponent {
  // Step management
  step: number = 1;
  
  // Form fields
  name: string = '';
  email: string = '';
  password: string = '';
  phone: string = '';
  address: string = '';
  acceptTerms: boolean = false;
  
  // UI states
  showPassword: boolean = false;
  loading: boolean = false;
  showSuccess: boolean = false;
  successMessage: string = '';
  
  // Error messages
  nameError: string = '';
  emailError: string = '';
  passwordError: string = '';

  apiUrl: string = 'http://localhost/mycanteen-api/';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  // Password strength checker
  getPasswordStrength(): string {
    if (!this.password) return '';
    
    const hasLetter = /[a-zA-Z]/.test(this.password);
    const hasNumber = /\d/.test(this.password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(this.password);
    const isLongEnough = this.password.length >= 8;
    
    const score = [hasLetter, hasNumber, hasSpecial, isLongEnough].filter(Boolean).length;
    
    if (score <= 1) return 'weak';
    if (score <= 3) return 'medium';
    return 'strong';
  }

  // Step 1 validation
  isStep1Valid(): boolean {
    return this.name.trim() !== '' && 
           this.isValidEmail(this.email) && 
           this.password.length >= 6;
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Move to step 2 with validation
  goToStep2() {
    this.nameError = '';
    this.emailError = '';
    this.passwordError = '';
    
    if (!this.name.trim()) {
      this.nameError = 'Name is required';
    }
    
    if (!this.isValidEmail(this.email)) {
      this.emailError = 'Valid email is required';
    }
    
    if (this.password.length < 6) {
      this.passwordError = 'Password must be at least 6 characters';
    }
    
    if (this.isStep1Valid()) {
      this.step = 2;
    }
  }

  register() {
    // Final validation
    if (!this.acceptTerms) {
      alert('Please accept Terms & Conditions');
      return;
    }

    this.loading = true;

    const formData = new FormData();
    formData.append('name', this.name);
    formData.append('email', this.email);
    formData.append('password', this.password);
    formData.append('phone', this.phone || '');
    formData.append('address', this.address || '');

    this.http.post(this.apiUrl + 'register.php', formData)
      .subscribe({
        next: (res: any) => {
          console.log('Register response:', res);
          
          if (res.status === 'success') {
            this.showSuccess = true;
            this.successMessage = 'Registration successful!';
            
            setTimeout(() => {
              this.router.navigate(['/login']);
            }, 2000);
          } else {
            alert(res.message || '❌ Registration failed');
          }
          this.loading = false;
        },
        error: (err) => {
          console.error('Error:', err);
          
          if (err.error && err.error.message) {
            alert(err.error.message);
          } else if (err.status === 0) {
            alert('Cannot connect to server. Make sure XAMPP/WAMP is running.');
          } else {
            alert('❌ Server error. Please try again.');
          }
          
          this.loading = false;
        }
      });
  }
}