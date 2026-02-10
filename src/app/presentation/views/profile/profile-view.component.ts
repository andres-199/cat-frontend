import { Component, OnInit } from '@angular/core'
import { CommonModule } from '@angular/common'
import { AuthService } from '../../../data/services/auth.service'
import { User } from '../../../core/models/user.model'

@Component({
	selector: 'app-profile-view',
	standalone: true,
	imports: [CommonModule],
	templateUrl: './profile-view.component.html',
	styleUrl: './profile-view.component.css'
})
export class ProfileViewComponent implements OnInit {
	user?: User

	constructor(private authService: AuthService) { }

	ngOnInit() {
		this.authService.getMe().subscribe(user => this.user = user)
	}
}
