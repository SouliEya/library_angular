import { Component } from '@angular/core';

// Composant racine de l'application
// Utilise l'architecture NgModule (standalone: false) comme dans les projets de référence
@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'library-angular';
}
