import { Component } from '@angular/core';
import { AuthServiceService } from '../../services/auth-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navigation-bar',
  standalone: false,
  templateUrl: './navigation-bar.component.html',
  styleUrl: './navigation-bar.component.css'
})
export class NavigationBarComponent {


  constructor(private authService: AuthServiceService, private router: Router) {}

  get username():any {
    return this.authService.getSubFromToken(); 
  }
  get userid(): any {
    return this.authService.getUserId();
  }
  
  get role(): string | null {
    return this.authService.getRole();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
