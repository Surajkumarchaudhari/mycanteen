import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {
  foods: any[] = [];
  loading = true;
  errorMessage = '';
  api = 'http://localhost/mycanteen-api/';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadFoods();
  }

  loadFoods(): void {
    this.loading = true;
    this.errorMessage = '';

    this.http.get<any>(this.api + 'getFoods.php').subscribe({
      next: (res) => {
        console.log('Home API Response:', res);

        if (res && res.status === 'success' && Array.isArray(res.data)) {
          this.foods = res.data
            .filter((item: any) => item.display_on === 'home' || item.display_on === 'both')
            .map((item: any) => {
              let imagePath = 'assets/images/fallback.jpg';

              if (item.image && item.image.trim() !== '') {
                imagePath = this.api + 'uploads/' + item.image;
              }

              return {
                id: item.id,
                name: item.name,
                price: Number(item.price),
                description: item.description || 'Delicious food available',
                imageUrl: imagePath
              };
            });

          if (this.foods.length === 0) {
            this.errorMessage = 'No products found for home page.';
          }
        } else {
          this.errorMessage = res?.message || 'Invalid API response.';
        }

        this.loading = false;
      },
      error: (err) => {
        console.error('Home load error:', err);
        this.loading = false;
        this.errorMessage = 'Unable to load home products. Check API / database.';
      }
    });
  }

  addToCart(item: any): void {
    const user = localStorage.getItem('user');

    if (!user) {
      alert('Please login first');
      this.router.navigate(['/login']);
      return;
    }

    let cart = JSON.parse(localStorage.getItem('cart') || '[]');

    const existingIndex = cart.findIndex((cartItem: any) => cartItem.id == item.id);

    if (existingIndex > -1) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({
        ...item,
        quantity: 1
      });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(item.name + ' added to cart!');
  }

  handleImageError(event: any): void {
    event.target.src = 'assets/images/fallback.jpg';
  }
}