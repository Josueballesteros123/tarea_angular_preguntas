import { Routes } from '@angular/router';
import { ListaPreguntasComponent } from './lista-preguntas/lista-preguntas.component';
import { CrearPreguntaComponent } from './crear-pregunta/crear-pregunta.component';
import { ModificarPreguntaComponent } from './modificar-pregunta/modificar-pregunta.component';

export const routes: Routes = [
    { path: 'lista', component: ListaPreguntasComponent },
    { path: 'nueva-pregunta', component: CrearPreguntaComponent },
    { path: 'actualizar-pregunta/:id', component: ModificarPreguntaComponent },
    { path: '', redirectTo: 'lista', pathMatch: 'full' },
    { path: '**', redirectTo: 'lista' }
];
