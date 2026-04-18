import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminRoutingModule } from './admin-routing.module';
import { AdminComponent } from './admin.component';
import { StatsComponent } from './stats/stats.component';

// Module Admin chargé en lazy loading
// Ce module n'est importé qu'au moment où l'utilisateur navigue vers /admin
// Même technique que dans angular-services-main
@NgModule({
  declarations: [
    AdminComponent,
    StatsComponent
  ],
  imports: [
    CommonModule,       // Fournit les directives de base (ngIf, ngFor, etc.)
    AdminRoutingModule  // Routes enfants du module
  ]
})
export class AdminModule { }
