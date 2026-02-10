import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { Router, RouterModule } from '@angular/router'
import { AuthService } from '../../../data/services/auth.service'

@Component({
	selector: 'app-login-view',
	standalone: true,
	imports: [CommonModule, FormsModule, RouterModule],
	templateUrl: './login-view.component.html',
	styleUrl: './login-view.component.css'
})
export class LoginViewComponent {
	username = '';
	password = '';
	loading = false;
	error = '';

	constructor(private authService: AuthService, private router: Router) { }

	onSubmit() {
		this.loading = true
		this.error = ''
		this.authService.login({ username: this.username, password: this.password }).subscribe({
			next: () => this.router.navigate(['/profile']),
			error: () => {
				this.error = 'Invalid username or password'
				this.loading = false
			}
		})
	}
}
