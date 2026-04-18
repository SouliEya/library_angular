import { Component, OnInit } from '@angular/core';
import { BookService } from '../../services/book.service';

// Composant de statistiques dans le module Admin
// Affiche des métriques calculées à partir des données de l'API
@Component({
  selector: 'app-stats',
  standalone: false,
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.css'
})
export class StatsComponent implements OnInit {

  totalBooks: number = 0;
  availableBooks: number = 0;
  unavailableBooks: number = 0;
  averagePrice: number = 0;
  categories: { name: string; count: number }[] = [];

  constructor(private bookService: BookService) { }

  // Lifecycle hook : calculer les statistiques au chargement
  ngOnInit(): void {
    this.bookService.getAllBooks().subscribe(
      (books: any[]) => {
        this.totalBooks = books.length;
        this.availableBooks = books.filter((b: any) => b.available).length;
        this.unavailableBooks = this.totalBooks - this.availableBooks;

        // Calcul du prix moyen
        const totalPrice = books.reduce((sum: number, b: any) => sum + b.price, 0);
        this.averagePrice = this.totalBooks > 0 ? totalPrice / this.totalBooks : 0;

        // Comptage par catégorie
        const catMap = new Map<string, number>();
        books.forEach((b: any) => {
          const count = catMap.get(b.category) || 0;
          catMap.set(b.category, count + 1);
        });
        this.categories = Array.from(catMap.entries()).map(([name, count]) => ({ name, count }));
      },
      (err: any) => {
        console.error('Erreur lors du chargement des statistiques : ', err);
      }
    );
  }
}
