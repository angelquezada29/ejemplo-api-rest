import { Routes } from '@angular/router';
import { PaginaInicio } from './pagina-inicio/pagina-inicio';
import { ListaUsuarios } from './lista-usuarios/lista-usuarios';

export const routes: Routes = [
  { path: '', component: PaginaInicio },       // ruta raíz
  { path: 'lista-usuarios', component: ListaUsuarios }  // ruta /lista-usuarios
];
