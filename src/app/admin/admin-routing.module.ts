import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { StatsComponent } from './stats/stats.component';

// Routes enfants du module Admin (lazy-loaded)
// Même pattern que dans angular-services-main avec admin-routing.module.ts
const routes: Routes = [
  {
    path: '', component: AdminComponent, children: [
      { path: '', redirectTo: 'stats', pathMatch: 'full' },
      { path: 'stats', component: StatsComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)], // forChild car c'est un module enfant
  exports: [RouterModule]
})
export class AdminRoutingModule { }
