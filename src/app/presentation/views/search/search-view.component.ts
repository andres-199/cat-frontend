import { Component, OnInit } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { CatService } from '../../../data/services/cat.service'
import { Breed } from '../../../core/models/breed.model'

@Component({
	selector: 'app-search-view',
	standalone: true,
	imports: [CommonModule, FormsModule],
	templateUrl: './search-view.component.html',
	styleUrl: './search-view.component.css'
})
export class SearchViewComponent implements OnInit {
	allBreeds: Breed[] = [];
	filteredBreeds: Breed[] = [];
	searchQuery: string = '';

	constructor(private catService: CatService) { }

	ngOnInit() {
		this.catService.getBreeds().subscribe(data => {
			this.allBreeds = data
			this.filteredBreeds = data
		})
	}

	onSearch() {
		if (!this.searchQuery.trim()) {
			this.filteredBreeds = this.allBreeds
			return
		}
		this.filteredBreeds = this.allBreeds.filter(b =>
			b.name.toLowerCase().includes(this.searchQuery.toLowerCase())
		)
	}
}
