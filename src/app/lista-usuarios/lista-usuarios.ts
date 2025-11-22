import { Component, OnInit } from '@angular/core';
import { UsuariosService, Usuario } from '../usuarios';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-lista-usuarios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-usuarios.html',
  styleUrl: './lista-usuarios.scss',
})
export class ListaUsuarios implements OnInit {
  listaUsuarios: Usuario[] = [];
data: any;

  constructor(
    private http: HttpClient,
    private servicioUsuarios: UsuariosService
  ) {

  }

  ngOnInit(): void {
    this.http.get('https://jsonplaceholder.typicode.com/posts/1')
      .subscribe(res => 
        {
          this.data = res;
          console.log('REspuesta')
          console.log(this.data)
  });


    this.servicioUsuarios.getUsuarios().subscribe(respuestaServicio => {
      console.log('RESPUESTA SERVICIO')
      console.log(respuestaServicio)
      respuestaServicio = this.listaUsuarios;
      console.log('LISTA DE USUARIOS')
      console.log(this.listaUsuarios)
    });
  }
}
