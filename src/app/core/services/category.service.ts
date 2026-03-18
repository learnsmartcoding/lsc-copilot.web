import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "../../../environments/environment";
import { Category } from "../models/model";

@Injectable({ providedIn: 'root' })
export class CategoryService {
private baseUrl = `${environment.apiBaseUrl}/categories`;


constructor(private http: HttpClient) {}


getAll() {
return this.http.get<Category[]>(this.baseUrl);
}


create(name: string) {
return this.http.post(this.baseUrl, { name });
}


update(id: number, name: string) {
return this.http.put(`${this.baseUrl}/${id}`, { name });
}


delete(id: number) {
return this.http.delete(`${this.baseUrl}/${id}`);
}
}