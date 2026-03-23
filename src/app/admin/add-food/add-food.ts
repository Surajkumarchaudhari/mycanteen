import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
// Remove AdminNavbarComponent import

@Component({
  selector: 'app-add-food',
  standalone: true,
  imports: [CommonModule, FormsModule], // Remove AdminNavbarComponent from here
  templateUrl: './add-food.html',
  styleUrls: ['./add-food.css']
})
export class AddFoodComponent {
  name = '';
  price = '';
  category = '';
  description = '';
  image: any = null;
  preview: any = null;
  display_on = 'menu';
  successMessage = '';
  isSubmitting = false;

  constructor(private http: HttpClient, private router: Router) {}

  selectImage(event: any) {
    this.image = event.target.files[0];
    
    if (this.image) {
      const reader = new FileReader();
      reader.onload = () => this.preview = reader.result;
      reader.readAsDataURL(this.image);
    }
  }

  removeImage(event: Event) {
    event.stopPropagation();
    this.image = null;
    this.preview = null;
  }

  addFood() {
    if (!this.name || !this.price || !this.category || !this.image) {
      return;
    }

    this.isSubmitting = true;

    const formData = new FormData();
    formData.append("name", this.name);
    formData.append("price", this.price.toString());
    formData.append("category", this.category);
    formData.append("description", this.description);
    formData.append("image", this.image);
    formData.append("display_on", this.display_on);

    this.http.post("http://localhost/mycanteen-api/addFood.php", formData)
      .subscribe({
        next: (res: any) => {
          this.successMessage = "✅ Food Added Successfully!";
          
          setTimeout(() => {
            this.router.navigate(['/admin/manage-food']);
          }, 1500);
        },
        error: (err) => {
          console.error('Error adding food:', err);
          alert('Failed to add food. Please try again.');
          this.isSubmitting = false;
        }
      });
  }

  goBack() {
    this.router.navigate(['/admin/dashboard']);
  }
}