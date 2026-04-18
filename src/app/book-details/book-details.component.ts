import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../services/book.service';

// Composant pour afficher les détails d'un livre
// Même pattern que ProductDetailsComponent dans crud-angular-main
// Récupère l'ID depuis l'URL via ActivatedRoute
@Component({
  selector: 'app-book-details',
  standalone: false,
  templateUrl: './book-details.component.html',
  styleUrl: './book-details.component.css'
})
export class BookDetailsComponent implements OnInit {

  book: any = null;

  constructor(
    private bookService: BookService,
    private route: ActivatedRoute, // Pour récupérer les paramètres de la route
    private router: Router
  ) { }

  // Lifecycle hook : récupérer l'ID du livre depuis l'URL et charger ses détails
  ngOnInit(): void {
    // Récupérer le paramètre :id depuis la route
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.bookService.getBookById(id).subscribe(
        (res) => {
          this.book = res;
        },
        (err) => {
          console.error('Erreur lors du chargement du livre : ', err);
          alert('Livre introuvable');
          this.router.navigate(['/books']);
        }
      );
    }
  }

  // Naviguer vers le formulaire de modification
  onEdit(): void {
    this.router.navigate(['/books/update', this.book.id]);
  }

  // Retourner à la liste
  goBack(): void {
    this.router.navigate(['/books']);
  }
}
