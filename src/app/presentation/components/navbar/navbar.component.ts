import { Component } from '@angular/core'
import { RouterModule } from '@angular/router'
import { CommonModule } from '@angular/common'
import { AuthService } from '../../../data/services/auth.service'

@Component({
	selector: 'app-navbar',
	standalone: true,
	imports: [RouterModule, CommonModule],
	templateUrl: './navbar.component.html',
	styleUrl: './navbar.component.css'
})
export class NavbarComponent {
	constructor(private authService: AuthService) { }

	isLoggedIn() {
		return this.authService.isLoggedIn()
	}

	logout() {
		this.authService.logout()
		this.reloadPage()
	}

	reloadPage() {
		location.reload()
	}
}
