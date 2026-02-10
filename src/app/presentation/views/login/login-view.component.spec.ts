import { ComponentFixture, TestBed } from '@angular/core/testing'
import { LoginViewComponent } from './login-view.component'
import { HttpClientTestingModule } from '@angular/common/http/testing'
import { RouterTestingModule } from '@angular/router/testing'
import { AuthService } from '../../../data/services/auth.service'
import { of, throwError } from 'rxjs'
import { FormsModule } from '@angular/forms'
import { Router } from '@angular/router'

describe('LoginViewComponent', () => {
	let component: LoginViewComponent
	let fixture: ComponentFixture<LoginViewComponent>
	let authService: AuthService
	let router: Router

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [LoginViewComponent, HttpClientTestingModule, RouterTestingModule, FormsModule],
			providers: [AuthService]
		}).compileComponents()

		fixture = TestBed.createComponent(LoginViewComponent)
		component = fixture.componentInstance
		authService = TestBed.inject(AuthService)
		router = TestBed.inject(Router)
		fixture.detectChanges()
	})

	it('should create', () => {
		expect(component).toBeTruthy()
	})

	it('should call authService.login on submit', () => {
		spyOn(authService, 'login').and.returnValue(of({ token: 'test' } as any))
		spyOn(router, 'navigate')
		component.username = 'test'
		component.password = 'pass'
		component.onSubmit()
		expect(authService.login).toHaveBeenCalledWith({ username: 'test', password: 'pass' })
		expect(router.navigate).toHaveBeenCalledWith(['/profile'])
	})

	it('should handle login error', () => {
		spyOn(authService, 'login').and.returnValue(throwError(() => new Error('Login failed')))
		component.onSubmit()
		expect(component.error).toBe('Invalid username or password')
		expect(component.loading).toBeFalse()
	})
})
