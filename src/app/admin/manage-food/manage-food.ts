import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-manage-food',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-food.html',
  styleUrls: ['./manage-food.css']
})
export class ManageFoodComponent implements OnInit {
  foods: any[] = [];
  filteredFoods: any[] = [];
  loading = false;
  editMode = false;
  selectedFood: any = null;
  searchTerm: string = '';
  filterDisplay: string = 'all';
  errorMessage: string = '';
  
  api = "http://localhost/mycanteen-api/";

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.loadFoods();
  }

  loadFoods() {
    this.loading = true;
    this.errorMessage = '';
    
    const url = this.api + "getFoods.php";
    console.log('Fetching from:', url);
    
    this.http.get(url, {
      headers: { 
        'Cache-Control': 'no-cache',
        'Pragma': 'no-cache'
      }
    }).subscribe({
      next: (res: any) => {
        console.log('API Response:', res);
        
        // Handle different response formats
        if (res && res.status === "success" && res.data) {
          this.foods = res.data;
        } else if (Array.isArray(res)) {
          this.foods = res;
        } else if (res && res.data) {
          this.foods = res.data;
        } else {
          this.foods = [];
          this.errorMessage = 'No food items found';
        }
        
        this.applyFilters();
        this.loading = false;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Error loading foods:', err);
        
        // Detailed error message
        if (err.status === 0) {
          this.errorMessage = 'Cannot connect to server. Make sure XAMPP/WAMP is running.';
        } else if (err.status === 404) {
          this.errorMessage = 'API endpoint not found. Check the URL.';
        } else if (err.status === 500) {
          this.errorMessage = 'Server error. Check your PHP code.';
        } else {
          this.errorMessage = 'Failed to load food items. Please try again.';
        }
        
        this.foods = [];
        this.filteredFoods = [];
        this.loading = false;
      }
    });
  }

  // Add this method to test with mock data
  loadMockData() {
    this.foods = [
      { id: 1, name: 'Burger', price: 120, category: 'Burger', image: 'burger.jpg', display_on: 'both' },
      { id: 2, name: 'Pizza', price: 250, category: 'Pizza', image: 'pizza.jpg', display_on: 'menu' },
      { id: 3, name: 'Cold Drink', price: 40, category: 'Drinks', image: 'drink.jpg', display_on: 'home' },
      { id: 4, name: 'French Fries', price: 80, category: 'Snacks', image: 'fries.jpg', display_on: 'both' },
      { id: 5, name: 'Sandwich', price: 60, category: 'Snacks', image: 'sandwich.jpg', display_on: 'menu' }
    ];
    this.applyFilters();
    this.loading = false;
    this.errorMessage = '';
  }

  applyFilters() {
    if (!this.foods || this.foods.length === 0) {
      this.filteredFoods = [];
      return;
    }

    this.filteredFoods = this.foods.filter(food => {
      const matchesSearch = !this.searchTerm || 
        (food.name && food.name.toLowerCase().includes(this.searchTerm.toLowerCase())) ||
        (food.category && food.category.toLowerCase().includes(this.searchTerm.toLowerCase()));
      
      const display = food.display_on || 'menu';
      const matchesDisplay = this.filterDisplay === 'all' || display === this.filterDisplay;
      
      return matchesSearch && matchesDisplay;
    });
  }

  filterFoods() {
    this.applyFilters();
  }

  getHomeCount(): number {
    return this.foods.filter(f => f.display_on === 'home' || f.display_on === 'both').length;
  }

  getMenuCount(): number {
    return this.foods.filter(f => f.display_on === 'menu' || f.display_on === 'both').length;
  }

  getBothCount(): number {
    return this.foods.filter(f => f.display_on === 'both').length;
  }

  deleteFood(id: any) {
    if (!confirm("Delete this item?")) return;

    this.loading = true;
    const formData = new FormData();
    formData.append("id", id.toString());

    this.http.post(this.api + "deleteFood.php", formData)
      .subscribe({
        next: (res: any) => {
          if (res.status === "success") {
            this.foods = this.foods.filter(f => f.id !== id);
            this.applyFilters();
            alert("✅ Deleted");
          } else {
            alert(res.message || "❌ Failed");
          }
          this.loading = false;
        },
        error: (err) => {
          console.error('Error:', err);
          alert("❌ Failed to delete");
          this.loading = false;
        }
      });
  }

  editFood(food: any) {
    this.editMode = true;
    this.selectedFood = { ...food };
  }

  cancelEdit() {
    this.editMode = false;
    this.selectedFood = null;
  }

  updateFood() {
    if (!this.selectedFood) return;

    const formData = new FormData();
    formData.append("id", this.selectedFood.id);
    formData.append("name", this.selectedFood.name);
    formData.append("price", this.selectedFood.price?.toString() || '0');
    formData.append("category", this.selectedFood.category);
    formData.append("display_on", this.selectedFood.display_on || 'menu');

    this.http.post(this.api + "updateFood.php", formData)
      .subscribe({
        next: (res: any) => {
          if (res.status === "success") {
            alert("✅ Updated");
            this.editMode = false;
            this.selectedFood = null;
            this.loadFoods();
          } else {
            alert(res.message || "❌ Update failed");
          }
        },
        error: (err) => {
          console.error('Error:', err);
          alert("❌ Update failed");
        }
      });
  }

  goToAdd() {
    this.router.navigate(['/admin/add-food']);
  }

  goBack() {
    this.router.navigate(['/admin/dashboard']);
  }

  onImgError(event: any) {
    event.target.src = 'assets/images/fallback.jpg';
  }
}