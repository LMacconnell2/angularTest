import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../data.service';

@Component({
  selector: 'app-data-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngFor="let item of items" class="item-card">
      <h3>{{ item.name }}</h3>
      <p>Status: {{ item.status }}</p>
    </div>
  `,
  styles: `.item-card { border: 1px solid #ccc; padding: 10px; margin: 10px; border-radius: 8px; }`
})
export class DataListComponent implements OnInit {
  items: any[] = [];
  private dataService = inject(DataService);

  ngOnInit() {
    this.dataService.getJsonData().subscribe(res => this.items = res.items);
  }
}
