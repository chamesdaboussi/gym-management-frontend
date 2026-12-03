import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Booking } from '../model/booking';
import { Session } from '../model/session';
@Injectable({ providedIn: 'root' })
export class BookingService {
  private apiUrl = '/api/bookings';
  constructor(private http: HttpClient) {}
  getAll(): Observable<Booking[]> { return this.http.get<Booking[]>(this.apiUrl); }
  getById(id: number): Observable<Booking> { return this.http.get<Booking>(`${this.apiUrl}/${id}`); }
  add(memberId: number, sessionId: number): Observable<Booking> { return this.http.post<Booking>(`${this.apiUrl}/${memberId}/${sessionId}`, null); }
  delete(id: number): Observable<string> { return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }); }
  sessionsOfMember(id: number): Observable<Session[]> { return this.http.get<Session[]>(`${this.apiUrl}/member/${id}/sessions`); }
}
