import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing'
import { RegisterViewComponent } from './register-view.component'
import { HttpClientTestingModule } from '@angular/common/http/testing'
import { RouterTestingModule } from '@angular/router/testing'
import { AuthService } from '../../../data/services/auth.service'
import { of, throwError } from 'rxjs'
import { FormsModule } from '@angular/forms'
import { Router } from '@angular/router'

describe('RegisterViewComponent', () => {
	let component: RegisterViewComponent
	let fixture: ComponentFixture<RegisterViewComponent>
	let authService: AuthService
	let router: Router

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [RegisterViewComponent, HttpClientTestingModule, RouterTestingModule, FormsModule],
			providers: [AuthService]
		}).compileComponents()

		fixture = TestBed.createComponent(RegisterViewComponent)
		component = fixture.componentInstance
		authService = TestBed.inject(AuthService)
		router = TestBed.inject(Router)
		fixture.detectChanges()
	})

	it('should create', () => {
		expect(component).toBeTruthy()
	})

	it('should call authService.register on submit', fakeAsync(() => {
		spyOn(authService, 'register').and.returnValue(of({} as any))
		spyOn(router, 'navigate')

		component.user = { username: 'test', email: 'test@test.com', password: 'password' }
		component.onSubmit()

		expect(authService.register).toHaveBeenCalledWith(component.user)
		expect(component.success).toBeTrue()

		tick(2000)
		expect(router.navigate).toHaveBeenCalledWith(['/login'])
	}))

	it('should handle registration error', () => {
		spyOn(authService, 'register').and.returnValue(throwError(() => ({ error: { message: 'User exists' } })))
		component.onSubmit()
		expect(component.error).toBe('User exists')
		expect(component.loading).toBeFalse()
	})
})
