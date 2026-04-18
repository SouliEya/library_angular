import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListBooksComponent } from './list-books/list-books.component';
import { BookDetailsComponent } from './book-details/book-details.component';
import { AddBookComponent } from './add-book/add-book.component';
import { UpdateBookComponent } from './update-book/update-book.component';

// Configuration des routes de l'application
// Même approche que dans crud-angular-main et angular-services-main
const routes: Routes = [
  // Route par défaut : liste des livres
  { path: '', redirectTo: 'books', pathMatch: 'full' },
  // Route vers la liste des livres
  { path: 'books', component: ListBooksComponent },
  // Route vers les détails d'un livre (paramètre dynamique :id)
  { path: 'books/details/:id', component: BookDetailsComponent },
  // Route vers le formulaire d'ajout
  { path: 'books/add', component: AddBookComponent },
  // Route vers le formulaire de modification (paramètre dynamique :id)
  { path: 'books/update/:id', component: UpdateBookComponent },
  // Lazy loading du module admin (chargé uniquement lorsque l'URL contient /admin)
  // Même technique que dans angular-services-main
  { path: 'admin', loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule) },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)], // Permet de configurer les routes de l'application
  exports: [RouterModule]
})
export class AppRoutingModule { }
