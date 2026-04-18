import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BookService } from '../services/book.service';

// Composant pour ajouter un nouveau livre
// Utilise les Reactive Forms avec validation (comme dans angular-forms-dev et crud-angular-main)
@Component({
  selector: 'app-add-book',
  standalone: false,
  templateUrl: './add-book.component.html',
  styleUrl: './add-book.component.css'
})
export class AddBookComponent {

  constructor(
    private bookService: BookService,
    private router: Router
  ) { }

  // Formulaire réactif avec validations
  // Même approche que dans ReactiveForm1Component (angular-forms-dev)
  bookForm = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),
    author: new FormControl('', [Validators.required]),
    description: new FormControl(''),
    category: new FormControl('Fiction', [Validators.required]),
    price: new FormControl(0, [Validators.required, Validators.min(0)]),
    available: new FormControl(true),
    publishDate: new FormControl(new Date().toISOString().split('T')[0])
  });

  // Méthode utilitaire pour vérifier si un champ est invalide et a été touché
  // Même pattern que isInvalidAndTouchedOrDirty dans angular-forms-dev
  isInvalidAndTouched(controlName: string): boolean {
    const control = this.bookForm.get(controlName);
    return control ? control.invalid && (control.touched || control.dirty) : false;
  }

  // Soumission du formulaire
  onSubmit(): void {
    // Marquer tous les champs comme touchés pour afficher les erreurs
    this.bookForm.markAllAsTouched();

    if (this.bookForm.invalid) {
      return;
    }

    // Appel au service pour ajouter le livre
    this.bookService.addBook(this.bookForm.value).subscribe(
      () => {
        alert('Livre ajouté avec succès !');
        this.router.navigate(['/books']); // Redirection vers la liste
      },
      (err) => {
        console.error('Erreur lors de l\'ajout : ', err);
      }
    );
  }
}
