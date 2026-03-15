import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DataList } from './data-list/data-list';
import { LoginComponent } from './login/login';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DataList, LoginComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-json-app');
}
