import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost/mycanteen-api/';

  constructor(private http: HttpClient) {}

  // Admin login
  adminLogin(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post(this.apiUrl + 'admin-login.php', credentials);
  }

  // User login
  userLogin(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post(this.apiUrl + 'user-login.php', credentials);
  }

  // Check if user is logged in
  isLoggedIn(): boolean {
    return !!localStorage.getItem('user') || !!localStorage.getItem('admin');
  }

  // Get current user
  getCurrentUser(): any {
    const user = localStorage.getItem('user');
    const admin = localStorage.getItem('admin');
    if (user) return JSON.parse(user);
    if (admin) return JSON.parse(admin);
    return null;
  }

  // Logout
  logout(): void {
    localStorage.removeItem('user');
    localStorage.removeItem('admin');
  }
}