import { ComponentFixture, TestBed } from '@angular/core/testing'
import { SearchViewComponent } from './search-view.component'
import { HttpClientTestingModule } from '@angular/common/http/testing'
import { CatService } from '../../../data/services/cat.service'
import { of } from 'rxjs'
import { Breed } from '../../../core/models/breed.model'
import { FormsModule } from '@angular/forms'

describe('SearchViewComponent', () => {
	let component: SearchViewComponent
	let fixture: ComponentFixture<SearchViewComponent>
	let catService: CatService

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [SearchViewComponent, HttpClientTestingModule, FormsModule],
			providers: [CatService]
		}).compileComponents()

		fixture = TestBed.createComponent(SearchViewComponent)
		component = fixture.componentInstance
		catService = TestBed.inject(CatService)
		fixture.detectChanges()
	})

	it('should create', () => {
		expect(component).toBeTruthy()
	})

	it('should filter breeds based on search query', () => {
		const mockBreeds: Breed[] = [
			{ id: 'abys', name: 'Abyssinian' } as Breed,
			{ id: 'aege', name: 'Aegean' } as Breed
		]
		component.allBreeds = mockBreeds
		component.searchQuery = 'Abys'
		component.onSearch()
		expect(component.filteredBreeds.length).toBe(1)
		expect(component.filteredBreeds[0].name).toBe('Abyssinian')
	})

	it('should show all breeds when query is empty', () => {
		const mockBreeds: Breed[] = [
			{ id: 'abys', name: 'Abyssinian' } as Breed,
			{ id: 'aege', name: 'Aegean' } as Breed
		]
		component.allBreeds = mockBreeds
		component.searchQuery = '   '
		component.onSearch()
		expect(component.filteredBreeds.length).toBe(2)
	})
})
