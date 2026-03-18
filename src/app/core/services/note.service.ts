import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Note } from '../models/model';

@Injectable({ providedIn: 'root' })
export class NoteService {
  private baseUrl = `${environment.apiBaseUrl}/notes`;

  constructor(private http: HttpClient) {}

  getByCategory(categoryId: number) {
    return this.http.get<Note[]>(`${this.baseUrl}/by-category/${categoryId}`);
  }

  getByUser(userId: number) {
    return this.http.get<Note[]>(`${this.baseUrl}/by-user/${userId}`);
  }

  getById(id: number) {
    return this.http.get<Note>(`${this.baseUrl}/${id}`);
  }

  create(note: { title: string; content?: string; categoryId: number }) {
    return this.http.post<Note>(this.baseUrl, note);
  }

  update(id: number, note: any) {
    return this.http.put(`${this.baseUrl}/${id}`, note);
  }

  delete(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
