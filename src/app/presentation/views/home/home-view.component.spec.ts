import { ComponentFixture, TestBed } from '@angular/core/testing'
import { HomeViewComponent } from './home-view.component'
import { HttpClientTestingModule } from '@angular/common/http/testing'
import { CatService } from '../../../data/services/cat.service'
import { of } from 'rxjs'
import { Breed } from '../../../core/models/breed.model'

describe('HomeViewComponent', () => {
	let component: HomeViewComponent
	let fixture: ComponentFixture<HomeViewComponent>
	let catService: CatService

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [HomeViewComponent, HttpClientTestingModule],
			providers: [CatService]
		}).compileComponents()

		fixture = TestBed.createComponent(HomeViewComponent)
		component = fixture.componentInstance
		catService = TestBed.inject(CatService)
		fixture.detectChanges()
	})

	it('should create', () => {
		expect(component).toBeTruthy()
	})

	it('should load breeds on init', () => {
		const mockBreeds: Breed[] = [{ id: 'abys', name: 'Abyssinian' } as Breed]
		spyOn(catService, 'getBreeds').and.returnValue(of(mockBreeds))
		component.ngOnInit()
		expect(component.breeds).toEqual(mockBreeds)
	})

	it('should handle carousel navigation', () => {
		component.breedImages = [{ url: '1' }, { url: '2' }, { url: '3' }] as any
		component.currentSlide = 0

		component.nextSlide()
		expect(component.currentSlide).toBe(1)

		component.nextSlide()
		expect(component.currentSlide).toBe(2)

		component.nextSlide()
		expect(component.currentSlide).toBe(0) // Loops back

		component.prevSlide()
		expect(component.currentSlide).toBe(2) // Loops back
	})
})
