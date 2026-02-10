import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable, tap } from 'rxjs'
import { User, AuthResponse } from '../../core/models/user.model'
import { environment } from '../../../environments/environment'

@Injectable({
	providedIn: 'root'
})
export class AuthService {
	private apiUrl = `${environment.apiUrl}/api`;

	constructor(private http: HttpClient) { }

	login(credentials: { username: string, password: string }): Observable<AuthResponse> {
		return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
			tap(res => localStorage.setItem('token', res.token))
		)
	}

	register(user: any): Observable<User> {
		return this.http.post<User>(`${this.apiUrl}/register`, user)
	}

	getMe(): Observable<User> {
		const token = localStorage.getItem('token')
		return this.http.get<User>(`${this.apiUrl}/me`, {
			headers: { Authorization: `Bearer ${token}` }
		})
	}

	logout(): void {
		localStorage.removeItem('token')
	}

	isLoggedIn(): boolean {
		return !!localStorage.getItem('token')
	}
}
