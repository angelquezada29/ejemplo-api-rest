import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-pagina-inicio',
  imports: [],
  templateUrl: './pagina-inicio.html',
  styleUrl: './pagina-inicio.scss',
})
export class PaginaInicio {
  protected readonly title = signal('ejemplo-api-rest');
}
