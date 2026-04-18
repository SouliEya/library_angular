import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ListBooksComponent } from './list-books/list-books.component';
import { BookDetailsComponent } from './book-details/book-details.component';
import { AddBookComponent } from './add-book/add-book.component';
import { UpdateBookComponent } from './update-book/update-book.component';
import { TruncatePipe } from './truncate.pipe';
import { CategoryBadgePipe } from './category-badge.pipe';
import { HoverDirective } from './hover.directive';
import { HighlightDirective } from './highlight.directive';

// Module principal de l'application
// Architecture NgModule classique (comme dans crud-angular-main, angular-services-main, angular-forms-dev)
// Le module Admin est chargé en lazy loading et n'est PAS importé ici
@NgModule({
  declarations: [
    // Composants déclarés dans ce module
    AppComponent,
    ListBooksComponent,
    BookDetailsComponent,
    AddBookComponent,
    UpdateBookComponent,
    // Pipes personnalisés (comme dans directive-pipe-main)
    TruncatePipe,
    CategoryBadgePipe,
    // Directives personnalisées (comme dans directive-pipe-main)
    HoverDirective,
    HighlightDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,         // Configuration des routes
    HttpClientModule,         // Pour utiliser HttpClient dans les services (comme dans crud-angular-main)
    ReactiveFormsModule,      // Pour les formulaires réactifs (comme dans angular-forms-dev)
    FormsModule               // Pour ngModel et les formulaires template-driven
  ],
  providers: [],
  bootstrap: [AppComponent]  // Composant racine bootstrappé au démarrage
})
export class AppModule { }
