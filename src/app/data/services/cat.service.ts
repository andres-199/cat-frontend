import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs'
import { Breed, CatImage } from '../../core/models/breed.model'
import { environment } from '../../../environments/environment'

@Injectable({
	providedIn: 'root'
})
export class CatService {
	private apiUrl = `${environment.apiUrl}/api`;

	constructor(private http: HttpClient) { }

	getBreeds(): Observable<Breed[]> {
		return this.http.get<Breed[]>(`${this.apiUrl}/breeds`)
	}

	getBreedById(id: string): Observable<Breed> {
		return this.http.get<Breed>(`${this.apiUrl}/breeds/${id}`)
	}

	searchBreeds(query: string): Observable<Breed[]> {
		return this.http.get<Breed[]>(`${this.apiUrl}/breeds/search?q=${query}`)
	}

	getImagesByBreedId(breedId: string): Observable<CatImage[]> {
		return this.http.get<CatImage[]>(`${this.apiUrl}/imagesbybreedid?breed_id=${breedId}`)
	}
}
