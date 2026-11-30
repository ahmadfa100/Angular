import { Component, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-categories-component',
  standalone: false,
  styleUrl: './categories-component.css',
  templateUrl: './categories-component.html',
})
export class CategoriesComponent implements OnInit {
  categories = signal<string[]>([]);

  isLoading = signal(true);

  ngOnInit() {
    setTimeout(() => {
      this.categories.set(['Electronics', 'Accessories']);
      this.isLoading.set(false);
    }, 1000);
  }
}
