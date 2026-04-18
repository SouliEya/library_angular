import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

// Service injectable pour gérer les opérations CRUD sur les livres
// Même pattern que ProductService dans crud-angular-main et FilmService dans angular-services-main
// Utilise HttpClient pour communiquer avec l'API REST (json-server sur le port 3000)
@Injectable({
  providedIn: 'root' // Disponible dans toute l'application sans le déclarer dans providers
})
export class BookService {

  // URL de base de l'API json-server
  private apiUrl = 'http://localhost:3000/books';

  constructor(private http: HttpClient) { }

  // Récupérer tous les livres
  getAllBooks(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  // Récupérer un livre par son ID
  getBookById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  // Ajouter un nouveau livre
  addBook(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  // Mettre à jour un livre existant
  updateBook(id: number, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  // Supprimer un livre par son ID
  deleteBook(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
