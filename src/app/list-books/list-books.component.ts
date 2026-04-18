import { Component, OnInit } from '@angular/core';
import { BookService } from '../services/book.service';

// Composant pour afficher la liste des livres
// Même pattern que ListProductComponent dans crud-angular-main et MoviesListComponent dans angular-services-main
@Component({
  selector: 'app-list-books',
  standalone: false,
  templateUrl: './list-books.component.html',
  styleUrl: './list-books.component.css'
})
export class ListBooksComponent implements OnInit {

  books: any[] = [];
  searchTerm: string = '';

  constructor(private bookService: BookService) { }

  // Lifecycle hook : s'exécute après le constructeur
  // Sert à initialiser les données (comme dans demo-standalone-main)
  ngOnInit(): void {
    this.loadBooks();
  }

  // Charger tous les livres depuis l'API
  loadBooks(): void {
    this.bookService.getAllBooks().subscribe(
      (res) => {
        this.books = res;
        console.log('Livres chargés : ', this.books);
      },
      (err) => {
        alert('Erreur lors du chargement des livres');
        console.error('Erreur : ', err);
      }
    );
  }

  // Supprimer un livre par son ID
  onDelete(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce livre ?')) {
      this.bookService.deleteBook(id).subscribe(
        () => {
          alert('Livre supprimé avec succès');
          // Recharger la liste après suppression
          this.loadBooks();
        },
        (err) => {
          console.error('Erreur lors de la suppression : ', err);
        }
      );
    }
  }

  // Filtrer les livres par titre ou auteur (recherche locale)
  get filteredBooks(): any[] {
    if (!this.searchTerm) return this.books;
    const term = this.searchTerm.toLowerCase();
    return this.books.filter((book: any) =>
      book.title.toLowerCase().includes(term) ||
      book.author.toLowerCase().includes(term) ||
      book.category.toLowerCase().includes(term)
    );
  }
}
