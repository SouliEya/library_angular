import { Directive, ElementRef, HostListener } from '@angular/core';

// Directive d'attribut pour ajouter un effet au survol (hover)
// Même approche que HoverDirective dans directive-pipe-main et angular-services-main
// Usage : <div appHover>Contenu</div>
@Directive({
  selector: '[appHover]',
  standalone: false
})
export class HoverDirective {

  constructor(private el: ElementRef) { }

  // Quand la souris entre dans l'élément
  @HostListener('mouseenter') onMouseEnter() {
    this.el.nativeElement.style.backgroundColor = '#e3f2fd';
    this.el.nativeElement.style.transition = 'background-color 0.3s ease';
  }

  // Quand la souris quitte l'élément
  @HostListener('mouseleave') onMouseLeave() {
    this.el.nativeElement.style.backgroundColor = '';
  }
}
