import { ComponentFixture, TestBed } from '@angular/core/testing'
import { ProfileViewComponent } from './profile-view.component'
import { HttpClientTestingModule } from '@angular/common/http/testing'
import { AuthService } from '../../../data/services/auth.service'
import { of } from 'rxjs'

describe('ProfileViewComponent', () => {
	let component: ProfileViewComponent
	let fixture: ComponentFixture<ProfileViewComponent>
	let authService: AuthService

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [ProfileViewComponent, HttpClientTestingModule],
			providers: [AuthService]
		}).compileComponents()

		fixture = TestBed.createComponent(ProfileViewComponent)
		component = fixture.componentInstance
		authService = TestBed.inject(AuthService)
		fixture.detectChanges()
	})

	it('should create', () => {
		expect(component).toBeTruthy()
	})

	it('should load user data on init', () => {
		const mockUser = { username: 'testuser', email: 'test@test.com' }
		spyOn(authService, 'getMe').and.returnValue(of(mockUser as any))
		component.ngOnInit()
		expect(component.user).toEqual(mockUser as any)
	})
})
