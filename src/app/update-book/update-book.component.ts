import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../services/book.service';

// Composant pour modifier un livre existant
// Même pattern que UpdateFilmComponent dans angular-services-main
// Charge les données du livre dans le formulaire pré-rempli
@Component({
  selector: 'app-update-book',
  standalone: false,
  templateUrl: './update-book.component.html',
  styleUrl: './update-book.component.css'
})
export class UpdateBookComponent implements OnInit {

  bookId!: number;

  // Formulaire réactif avec les mêmes champs que AddBookComponent
  bookForm = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),
    author: new FormControl('', [Validators.required]),
    description: new FormControl(''),
    category: new FormControl('Fiction', [Validators.required]),
    price: new FormControl(0, [Validators.required, Validators.min(0)]),
    available: new FormControl(true),
    publishDate: new FormControl('')
  });

  constructor(
    private bookService: BookService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  // Lifecycle hook : charger le livre à modifier depuis l'API
  ngOnInit(): void {
    this.bookId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.bookId) {
      this.bookService.getBookById(this.bookId).subscribe(
        (book) => {
          // Pré-remplir le formulaire avec les données du livre
          this.bookForm.patchValue({
            title: book.title,
            author: book.author,
            description: book.description,
            category: book.category,
            price: book.price,
            available: book.available,
            publishDate: book.publishDate
          });
        },
        (err) => {
          console.error('Erreur lors du chargement : ', err);
          this.router.navigate(['/books']);
        }
      );
    }
  }

  // Méthode utilitaire pour la validation (même pattern que AddBookComponent)
  isInvalidAndTouched(controlName: string): boolean {
    const control = this.bookForm.get(controlName);
    return control ? control.invalid && (control.touched || control.dirty) : false;
  }

  // Soumission de la modification
  onUpdate(): void {
    this.bookForm.markAllAsTouched();
    if (this.bookForm.invalid) {
      return;
    }

    this.bookService.updateBook(this.bookId, this.bookForm.value).subscribe(
      () => {
        alert('Livre modifié avec succès !');
        this.router.navigate(['/books']);
      },
      (err) => {
        console.error('Erreur lors de la modification : ', err);
      }
    );
  }
}
