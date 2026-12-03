import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Plan } from '../model/plan';
@Injectable({ providedIn: 'root' })
export class PlanService {
  private apiUrl = '/api/plans';
  constructor(private http: HttpClient) {}
  getAll(): Observable<Plan[]> { return this.http.get<Plan[]>(this.apiUrl); }
  getById(id: number): Observable<Plan> { return this.http.get<Plan>(`${this.apiUrl}/${id}`); }
  add(item: Plan): Observable<Plan> { return this.http.post<Plan>(this.apiUrl, item); }
  update(id: number, item: Plan): Observable<Plan> { return this.http.put<Plan>(`${this.apiUrl}/${id}`, item); }
  delete(id: number): Observable<string> { return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }); }
}
