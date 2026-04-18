import { Pipe, PipeTransform } from '@angular/core';

// Pipe personnalisé pour retourner la classe CSS du badge selon la catégorie
// Permet d'appliquer dynamiquement un style de badge Bootstrap
// Usage : [ngClass]="book.category | categoryBadge"
@Pipe({
  name: 'categoryBadge',
  standalone: false
})
export class CategoryBadgePipe implements PipeTransform {

  transform(category: string): string {
    switch (category?.toLowerCase()) {
      case 'fiction':
        return 'badge badge-fiction';
      case 'informatique':
        return 'badge badge-informatique';
      case 'classique':
        return 'badge badge-classique';
      default:
        return 'badge badge-default';
    }
  }
}
