import { ComponentFixture, TestBed } from '@angular/core/testing'
import { NavbarComponent } from './navbar.component'
import { RouterTestingModule } from '@angular/router/testing'
import { HttpClientTestingModule } from '@angular/common/http/testing'
import { AuthService } from '../../../data/services/auth.service'
import { of } from 'rxjs'

describe('NavbarComponent', () => {
	let component: NavbarComponent
	let fixture: ComponentFixture<NavbarComponent>
	let authService: AuthService

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [NavbarComponent, RouterTestingModule, HttpClientTestingModule],
			providers: [AuthService]
		}).compileComponents()

		fixture = TestBed.createComponent(NavbarComponent)
		component = fixture.componentInstance
		authService = TestBed.inject(AuthService)
		fixture.detectChanges()
	})

	it('should create', () => {
		expect(component).toBeTruthy()
	})

	it('should show login/register links when not logged in', () => {
		spyOn(authService, 'isLoggedIn').and.returnValue(false)
		fixture.detectChanges()
		const compiled = fixture.nativeElement as HTMLElement
		expect(compiled.querySelector('.btn-login')).toBeTruthy()
		expect(compiled.querySelector('.btn-register')).toBeTruthy()
	})

	it('should show profile/logout links when logged in', () => {
		spyOn(authService, 'isLoggedIn').and.returnValue(true)
		fixture.detectChanges()
		const compiled = fixture.nativeElement as HTMLElement
		expect(compiled.querySelector('.btn-logout')).toBeTruthy()
		expect(compiled.innerText).toContain('Profile')
	})

	it('should call logout on button click', () => {
		spyOn(authService, 'isLoggedIn').and.returnValue(true)
		spyOn(authService, 'logout')
		// Mock the reloadPage method instead of location directly
		spyOn(component, 'reloadPage').and.callFake(() => { })

		fixture.detectChanges()
		const logoutBtn = fixture.nativeElement.querySelector('.btn-logout') as HTMLButtonElement
		logoutBtn.click()
		expect(authService.logout).toHaveBeenCalled()
		expect(component.reloadPage).toHaveBeenCalled()
	})
})
