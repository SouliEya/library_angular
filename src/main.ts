import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

// Point d'entrée de l'application Angular
// On utilise le bootstrap par module (NgModule) comme dans les projets de référence
platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
