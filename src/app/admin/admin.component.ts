import { Component } from '@angular/core';

// Composant conteneur du module Admin
// Contient un router-outlet pour les routes enfants (stats, etc.)
@Component({
  selector: 'app-admin',
  standalone: false,
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent { }
