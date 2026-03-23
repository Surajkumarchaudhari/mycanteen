import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-navbar.html',
  styleUrls: ['./admin-navbar.css']
})
export class AdminNavbarComponent {
  constructor(private router: Router) {}

  logout() {
    if (confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('admin');
      localStorage.removeItem('user');
      this.router.navigate(['/login']);
    }
  }
}