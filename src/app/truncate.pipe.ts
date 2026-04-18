import { Pipe, PipeTransform } from '@angular/core';

// Pipe personnalisé pour tronquer un texte à une longueur donnée
// Même approche que le TruncatePipe dans directive-pipe-main et crud-angular-main
// Usage : {{ texte | truncate:50 }}
@Pipe({
  name: 'truncate',
  standalone: false
})
export class TruncatePipe implements PipeTransform {

  transform(value: string, limit: number = 100): string {
    if (!value) return '';
    if (value.length <= limit) return value;
    return value.substring(0, limit) + '...';
  }
}
