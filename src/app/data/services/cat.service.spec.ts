import { TestBed } from '@angular/core/testing'
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing'
import { CatService } from './cat.service'
import { environment } from '../../../environments/environment'
import { Breed } from '../../core/models/breed.model'

describe('CatService', () => {
	let service: CatService
	let httpMock: HttpTestingController

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [HttpClientTestingModule],
			providers: [CatService]
		})
		service = TestBed.inject(CatService)
		httpMock = TestBed.inject(HttpTestingController)
	})

	afterEach(() => {
		httpMock.verify()
	})

	it('should be created', () => {
		expect(service).toBeTruthy()
	})

	it('should fetch breeds', () => {
		const mockBreeds: Breed[] = [{ id: 'abys', name: 'Abyssinian' } as Breed]

		service.getBreeds().subscribe(breeds => {
			expect(breeds.length).toBe(1)
			expect(breeds).toEqual(mockBreeds)
		})

		const req = httpMock.expectOne(`${environment.apiUrl}/api/breeds`)
		expect(req.request.method).toBe('GET')
		req.flush(mockBreeds)
	})

	it('should fetch breed by id', () => {
		const mockBreed = { id: 'abys', name: 'Abyssinian' } as Breed

		service.getBreedById('abys').subscribe(breed => {
			expect(breed).toEqual(mockBreed)
		})

		const req = httpMock.expectOne(`${environment.apiUrl}/api/breeds/abys`)
		expect(req.request.method).toBe('GET')
		req.flush(mockBreed)
	})

	it('should search breeds', () => {
		const mockBreeds: Breed[] = [{ id: 'abys', name: 'Abyssinian' } as Breed]

		service.searchBreeds('abys').subscribe(breeds => {
			expect(breeds).toEqual(mockBreeds)
		})

		const req = httpMock.expectOne(`${environment.apiUrl}/api/breeds/search?q=abys`)
		expect(req.request.method).toBe('GET')
		req.flush(mockBreeds)
	})
})
