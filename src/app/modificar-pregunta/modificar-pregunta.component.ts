import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ApiPreguntasService } from '../services/api-preguntas.service';

@Component({
  selector: 'app-modificar-pregunta',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './modificar-pregunta.component.html'
})
export class ModificarPreguntaComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  private apiPreguntas = inject(ApiPreguntasService);
  private enrutador = inject(Router);
  private rutaActiva = inject(ActivatedRoute);

  idSeleccionado!: number;

  formularioPregunta: FormGroup = this.formBuilder.group({
    enunciado: ['', Validators.required],
    orden: ['', [Validators.required, Validators.min(1)]],
    peso: ['', [Validators.required, Validators.min(0)]],
    descripcion: ['', Validators.required]
  });

  ngOnInit(): void {
    const parametroId = this.rutaActiva.snapshot.paramMap.get('id');
    if (parametroId) {
      this.idSeleccionado = Number(parametroId);
      this.apiPreguntas.uno(this.idSeleccionado).subscribe({
        next: (dto) => this.formularioPregunta.patchValue(dto),
        error: () => this.enrutador.navigate(['/lista'])
      });
    } else {
      this.enrutador.navigate(['/lista']);
    }
  }

  procesarFormulario() {
    if (this.formularioPregunta.valid) {
      this.apiPreguntas.actualizar(this.idSeleccionado, this.formularioPregunta.value).subscribe({
        next: () => this.enrutador.navigate(['/lista']),
        error: (e) => console.error(e)
      });
    }
  }
}
