import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class DataService {
  private http = inject(HttpClient);
  
  getJsonData() {
    return this.http.get<any>('assets/data.json');
  }
}