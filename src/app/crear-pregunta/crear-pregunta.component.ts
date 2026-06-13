import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ApiPreguntasService } from '../services/api-preguntas.service';

@Component({
  selector: 'app-crear-pregunta',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './crear-pregunta.component.html'
})
export class CrearPreguntaComponent {
  private formBuilder = inject(FormBuilder);
  private apiPreguntas = inject(ApiPreguntasService);
  private enrutador = inject(Router);

  formularioPregunta: FormGroup = this.formBuilder.group({
    enunciado: ['', Validators.required],
    orden: ['', [Validators.required, Validators.min(1)]],
    peso: ['', [Validators.required, Validators.min(0)]],
    descripcion: ['', Validators.required]
  });

  procesarFormulario() {
    if (this.formularioPregunta.valid) {
      this.apiPreguntas.insertar(this.formularioPregunta.value).subscribe({
        next: () => this.enrutador.navigate(['/lista']),
        error: (e) => console.error(e)
      });
    }
  }
}
