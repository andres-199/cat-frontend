import { Routes } from '@angular/router'
import { HomeViewComponent } from './presentation/views/home/home-view.component'
import { SearchViewComponent } from './presentation/views/search/search-view.component'
import { LoginViewComponent } from './presentation/views/login/login-view.component'
import { RegisterViewComponent } from './presentation/views/register/register-view.component'
import { ProfileViewComponent } from './presentation/views/profile/profile-view.component'
import { authGuard } from './core/guards/auth.guard'

export const routes: Routes = [
	{ path: '', redirectTo: 'breeds', pathMatch: 'full' },
	{ path: 'breeds', component: HomeViewComponent },
	{ path: 'search', component: SearchViewComponent },
	{ path: 'login', component: LoginViewComponent },
	{ path: 'register', component: RegisterViewComponent },
	{ path: 'profile', component: ProfileViewComponent, canActivate: [authGuard] },
	{ path: '**', redirectTo: 'breeds' }
]
