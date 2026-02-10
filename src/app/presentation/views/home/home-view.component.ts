import { Component, OnInit } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { CatService } from '../../../data/services/cat.service'
import { Breed, CatImage } from '../../../core/models/breed.model'

@Component({
	selector: 'app-home-view',
	standalone: true,
	imports: [CommonModule, FormsModule],
	templateUrl: './home-view.component.html',
	styleUrl: './home-view.component.css'
})
export class HomeViewComponent implements OnInit {
	breeds: Breed[] = [];
	selectedBreedId: string = '';
	selectedBreed?: Breed
	breedImages: CatImage[] = [];
	currentSlide = 0;
	loading = false;

	constructor(private catService: CatService) { }

	ngOnInit() {
		this.catService.getBreeds().subscribe(data => this.breeds = data)
	}

	onBreedSelect() {
		this.loading = true
		this.catService.getBreedById(this.selectedBreedId).subscribe(breed => {
			this.selectedBreed = breed
			this.catService.getImagesByBreedId(this.selectedBreedId).subscribe(images => {
				this.breedImages = images
				this.currentSlide = 0
				this.loading = false
			})
		})
	}

	nextSlide() { this.currentSlide = (this.currentSlide + 1) % this.breedImages.length }
	prevSlide() { this.currentSlide = (this.currentSlide - 1 + this.breedImages.length) % this.breedImages.length }
}
