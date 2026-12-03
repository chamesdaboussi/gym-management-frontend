import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Subscription } from '../model/subscription';
@Injectable({ providedIn: 'root' })
export class SubscriptionService {
  private apiUrl = '/api/subscriptions';
  constructor(private http: HttpClient) {}
  getAll(): Observable<Subscription[]> { return this.http.get<Subscription[]>(this.apiUrl); }
  getById(id: number): Observable<Subscription> { return this.http.get<Subscription>(`${this.apiUrl}/${id}`); }
  add(memberId: number, planId: number): Observable<Subscription> { return this.http.post<Subscription>(`${this.apiUrl}/${memberId}/${planId}`, null); }
  delete(id: number): Observable<string> { return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }); }
  getExpired(): Observable<Subscription[]> { return this.http.get<Subscription[]>(`${this.apiUrl}/expired`); }
}
