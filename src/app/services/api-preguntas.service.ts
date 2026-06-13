import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PreguntaDTO } from '../models/pregunta.dto';

@Injectable({
  providedIn: 'root'
})
export class ApiPreguntasService {
  private http = inject(HttpClient);
  private apiUrl = 'https://localhost:44304/api/preguntasapi';

  todos(): Observable<PreguntaDTO[]> {
    return this.http.get<PreguntaDTO[]>(this.apiUrl);
  }

  uno(id: number): Observable<PreguntaDTO> {
    return this.http.get<PreguntaDTO>(`${this.apiUrl}/${id}`);
  }

  insertar(pregunta: PreguntaDTO): Observable<PreguntaDTO> {
    return this.http.post<PreguntaDTO>(this.apiUrl, pregunta);
  }

  actualizar(id: number, pregunta: PreguntaDTO): Observable<PreguntaDTO> {
    return this.http.put<PreguntaDTO>(`${this.apiUrl}/${id}`, pregunta);
  }

  eliminar(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
