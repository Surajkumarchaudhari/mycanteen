import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class MenuComponent implements OnInit {
  allFoods: any[] = [];
  filteredFoods: any[] = [];
  loading = true;
  searchTerm = '';
  selectedCategory = 'all';
  errorMessage = '';

  api = 'http://localhost/mycanteen-api/';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadMenu();
  }

  loadMenu(): void {
    this.loading = true;
    this.errorMessage = '';

    this.http.get<any>(this.api + 'get-menu-food.php').subscribe({
      next: (res) => {
        console.log('Menu API Response:', res);

        if (res && res.status === 'success' && Array.isArray(res.data)) {
          this.allFoods = res.data.map((item: any) => {
            let imagePath = 'assets/images/fallback.jpg';

            if (item.image && item.image.trim() !== '') {
              imagePath = this.api + 'uploads/' + item.image;
            }

            return {
              id: item.id,
              name: item.name,
              price: Number(item.price),
              category: item.category ? item.category.toLowerCase() : 'snacks',
              description: item.description || 'Delicious food available',
              imageUrl: imagePath
            };
          });

          this.filteredFoods = [...this.allFoods];

          if (this.allFoods.length === 0) {
            this.errorMessage = 'No products found in menu.';
          }
        } else {
          this.errorMessage = res?.message || 'Invalid API response.';
        }

        this.loading = false;
      },
      error: (err) => {
        console.error('Menu load error:', err);
        this.loading = false;
        this.errorMessage = 'Unable to load menu products. Check API / database.';
      }
    });
  }

  filterItems(): void {
    let filtered = [...this.allFoods];

    if (this.searchTerm.trim() !== '') {
      const term = this.searchTerm.toLowerCase().trim();
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term)
      );
    }

    if (this.selectedCategory !== 'all') {
      filtered = filtered.filter((item) => item.category === this.selectedCategory);
    }

    this.filteredFoods = filtered;
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = 'all';
    this.filteredFoods = [...this.allFoods];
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