import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Session } from '../model/session';
@Injectable({ providedIn: 'root' })
export class SessionService {
  private apiUrl = '/api/sessions';
  constructor(private http: HttpClient) {}
  getAll(): Observable<Session[]> { return this.http.get<Session[]>(this.apiUrl); }
  getById(id: number): Observable<Session> { return this.http.get<Session>(`${this.apiUrl}/${id}`); }
  add(coachId: number, item: Session): Observable<Session> { return this.http.post<Session>(`${this.apiUrl}/coach/${coachId}`, item); }
  update(id: number, item: Session): Observable<Session> { return this.http.put<Session>(`${this.apiUrl}/${id}`, item); }
  delete(id: number): Observable<string> { return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }); }
  byCoach(id: number): Observable<Session[]> { return this.http.get<Session[]>(`${this.apiUrl}/coach/${id}`); }
}
