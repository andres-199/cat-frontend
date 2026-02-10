import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { Router, RouterModule } from '@angular/router'
import { AuthService } from '../../../data/services/auth.service'

@Component({
	selector: 'app-register-view',
	standalone: true,
	imports: [CommonModule, FormsModule, RouterModule],
	templateUrl: './register-view.component.html',
	styleUrl: './register-view.component.css'
})
export class RegisterViewComponent {
	user = { username: '', email: '', password: '' };
	loading = false;
	success = false;
	error = '';

	constructor(private authService: AuthService, private router: Router) { }

	onSubmit() {
		this.loading = true
		this.error = ''
		this.authService.register(this.user).subscribe({
			next: () => {
				this.success = true
				setTimeout(() => this.router.navigate(['/login']), 2000)
			},
			error: (err) => {
				this.error = err.error?.message || 'Error creating account'
				this.loading = false
			}
		})
	}
}
