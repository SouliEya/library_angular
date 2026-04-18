import { Directive, ElementRef, Input, OnInit } from '@angular/core';

// Directive d'attribut pour surligner un texte avec une couleur donnée
// Même approche que HighlightDirective dans directive-pipe-main
// Usage : <p appHighlight>Texte surligné</p>
// Usage avec couleur : <p appHighlight="red">Texte en rouge</p>
@Directive({
  selector: '[appHighlight]',
  standalone: false
})
export class HighlightDirective implements OnInit {

  // Couleur de surlignage (jaune par défaut)
  @Input('appHighlight') highlightColor: string = 'yellow';

  constructor(private el: ElementRef) { }

  ngOnInit() {
    this.el.nativeElement.style.backgroundColor = this.highlightColor || 'yellow';
    this.el.nativeElement.style.padding = '2px 4px';
    this.el.nativeElement.style.borderRadius = '3px';
  }
}
