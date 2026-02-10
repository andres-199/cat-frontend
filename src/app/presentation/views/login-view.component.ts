import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { Router, RouterModule } from '@angular/router'
import { AuthService } from '../../data/services/auth.service'

@Component({
	selector: 'app-login-view',
	standalone: true,
	imports: [CommonModule, FormsModule, RouterModule],
	template: `
    <div class="auth-container">
      <div class="glass-auth-card fade-in">
        <h2 class="text-center mb-4 text-vibrant">Welcome Back! 🐾</h2>
        <form (ngSubmit)="onSubmit()">
          <div class="mb-3">
            <label class="form-label">Username</label>
            <input type="text" class="form-control glass-input" [(ngModel)]="username" name="username" required>
          </div>
          <div class="mb-4">
            <label class="form-label">Password</label>
            <input type="password" class="form-control glass-input" [(ngModel)]="password" name="password" required>
          </div>
          <button type="submit" class="btn btn-vibrant w-100 mb-3" [disabled]="loading">
            {{ loading ? 'Logging in...' : 'Login' }}
          </button>
          <p class="text-center text-light">Don't have an account? <a routerLink="/register" class="text-vibrant">Register here</a></p>
          <div *ngIf="error" class="alert alert-danger mt-3">{{ error }}</div>
        </form>
      </div>
    </div>
  `,
	styles: [`
    .auth-container { height: 80vh; display: flex; align-items: center; justify-content: center; }
    .glass-auth-card {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(20px);
      padding: 3rem;
      border-radius: 25px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      width: 100%;
      max-width: 400px;
    }
    .glass-input { background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.2); color: white; border-radius: 10px; }
    .glass-input:focus { background: rgba(255, 255, 255, 0.15); box-shadow: 0 0 10px rgba(254, 107, 139, 0.3); }
    .text-vibrant { color: #fe6b8b; }
    .btn-vibrant { background: linear-gradient(45deg, #fe6b88 30%, #ff8e53 90%); color: white; border: none; font-weight: 600; padding: 0.8rem; border-radius: 10px; }
    .fade-in { animation: fadeIn 0.8s ease-in; }
    @keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
  `]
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
