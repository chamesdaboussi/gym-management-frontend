import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Coach } from '../model/coach';
import { Specialty } from '../model/coach';
@Injectable({ providedIn: 'root' })
export class CoachService {
  private apiUrl = '/api/coaches';
  constructor(private http: HttpClient) {}
  getAll(): Observable<Coach[]> { return this.http.get<Coach[]>(this.apiUrl); }
  getById(id: number): Observable<Coach> { return this.http.get<Coach>(`${this.apiUrl}/${id}`); }
  add(item: Coach): Observable<Coach> { return this.http.post<Coach>(this.apiUrl, item); }
  update(id: number, item: Coach): Observable<Coach> { return this.http.put<Coach>(`${this.apiUrl}/${id}`, item); }
  delete(id: number): Observable<string> { return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }); }
  bySpecialty(s: Specialty): Observable<Coach[]> { return this.http.get<Coach[]>(`${this.apiUrl}/specialty/${s}`); }
}
