import { Component, OnInit } from '@angular/core';
import { UsuariosService, Usuario } from '../usuarios';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-lista-usuarios',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './lista-usuarios.html',
  styleUrl: './lista-usuarios.scss',
})
export class ListaUsuarios implements OnInit {
  listaUsuarios: Usuario[] = [];
data: any;

  constructor(
    private servicioUsuarios: UsuariosService
  ) {

  }

  ngOnInit(): void {
    this.servicioUsuarios.getUsuarios().subscribe(respuestaServicio => {
      console.log('RESPUESTA SERVICIO')
      console.log(respuestaServicio)
      respuestaServicio = this.listaUsuarios;
      console.log('LISTA DE USUARIOS')
      console.log(this.listaUsuarios)
    });
  }
}
