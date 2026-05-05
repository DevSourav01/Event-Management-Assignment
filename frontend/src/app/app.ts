import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App{
  protected readonly title = signal('frontend');
  user: any = null;

  ngOnInit(){
    const data = localStorage.getItem('user');
    this.user=data?JSON.parse(data):null
  }

  logout(): void {
    localStorage.removeItem('user');
    this.user = null;
  }
}