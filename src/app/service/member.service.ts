import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Member } from '../model/member';
@Injectable({ providedIn: 'root' })
export class MemberService {
  private apiUrl = '/api/members';
  constructor(private http: HttpClient) {}
  getAll(): Observable<Member[]> { return this.http.get<Member[]>(this.apiUrl); }
  getById(id: number): Observable<Member> { return this.http.get<Member>(`${this.apiUrl}/${id}`); }
  add(item: Member): Observable<Member> { return this.http.post<Member>(this.apiUrl, item); }
  update(id: number, item: Member): Observable<Member> { return this.http.put<Member>(`${this.apiUrl}/${id}`, item); }
  delete(id: number): Observable<string> { return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }); }
}
