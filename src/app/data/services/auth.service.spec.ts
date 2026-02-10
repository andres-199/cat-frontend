import { TestBed } from '@angular/core/testing'
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing'
import { AuthService } from './auth.service'
import { environment } from '../../../environments/environment'

describe('AuthService', () => {
	let service: AuthService
	let httpMock: HttpTestingController

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [HttpClientTestingModule],
			providers: [AuthService]
		})
		service = TestBed.inject(AuthService)
		httpMock = TestBed.inject(HttpTestingController)
		localStorage.clear()
	})

	afterEach(() => {
		httpMock.verify()
	})

	it('should be created', () => {
		expect(service).toBeTruthy()
	})

	it('should login and store token', () => {
		const mockResponse = { token: 'fake-token' }
		const credentials = { username: 'testuser', password: 'password' }

		service.login(credentials).subscribe(res => {
			expect(res.token).toBe('fake-token')
			expect(localStorage.getItem('token')).toBe('fake-token')
		})

		const req = httpMock.expectOne(`${environment.apiUrl}/api/login`)
		expect(req.request.method).toBe('POST')
		req.flush(mockResponse)
	})

	it('should logout and remove token', () => {
		localStorage.setItem('token', 'fake-token')
		service.logout()
		expect(localStorage.getItem('token')).toBeNull()
	})

	it('should return true if logged in', () => {
		localStorage.setItem('token', 'fake-token')
		expect(service.isLoggedIn()).toBeTrue()
	})

	it('should return false if not logged in', () => {
		expect(service.isLoggedIn()).toBeFalse()
	})
})
