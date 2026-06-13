import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PreguntaDTO } from '../models/pregunta.dto';
import { ApiPreguntasService } from '../services/api-preguntas.service';

@Component({
  selector: 'app-lista-preguntas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './lista-preguntas.component.html'
})
export class ListaPreguntasComponent implements OnInit {
  listaPreguntas: PreguntaDTO[] = [];
  private apiPreguntas = inject(ApiPreguntasService);

  ngOnInit(): void {
    this.obtenerDatos();
  }

  obtenerDatos() {
    this.apiPreguntas.todos().subscribe({
      next: (resp) => this.listaPreguntas = resp,
      error: (e) => console.error(e)
    });
  }

  borrarPregunta(id: number | undefined) {
    if (!id) return;
    if (confirm('Atención: ¿Desea borrar esta pregunta del sistema?')) {
      this.apiPreguntas.eliminar(id).subscribe({
        next: () => this.obtenerDatos(),
        error: (e) => console.error(e)
      });
    }
  }
}
