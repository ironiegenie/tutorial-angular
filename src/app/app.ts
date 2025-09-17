import { Component, signal } from '@angular/core';
import { Header } from "./components/header/header";
import { Home } from "./components/home/home";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Header, RouterOutlet],
  template: `
    <app-header/>
    <main>
      <router-outlet/>
    </main>
    
  `,
  styles: [
    `
    main {
      padding: 16px;
    }
    `
  ],
})
export class App {
  protected readonly title = signal('schlanker-angular');
}
