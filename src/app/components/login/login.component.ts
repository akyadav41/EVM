import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthServiceService } from '../../services/auth-service.service';
interface UserMock {
  username: string;
  password: string;
  role: 'admin' | 'electoral' | 'voter';
}

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent 
{
  errorMsg: string = '';

  link:string='';
  constructor(private router: Router , 
    private http : HttpClient,
    private authService: AuthServiceService
  ) {}

  onLogin(form: any) 
  {
    if (form.valid) 
      {

        this.link = 'http://localhost:8088/api/evs/auth/login';
        this.http.post<any>(this.link, form.value).subscribe({
          next: (response) => {
          const token = response.token;
          const role = response.role;

          this.authService.saveToken(token);
          this.authService.saveRole(role);

          switch (role) {
            case 'ADMIN':
              // alert('Login successful');
              this.router.navigate(['/admin-dashboard']);
              break;
            case 'ELECTORAL_OFFICER':
              //alert('Login successful');
              this.router.navigate(['/electoral-officer-dashboard']);
              break;
            case 'VOTER':
              //alert('Login successful');
              this.router.navigate(['/voter-dashboard']);
              break;
            case 'USER':
              //alert('Login successful');
              this.router.navigate(['/voter-dashboard']);
              break;
            default:
              this.errorMsg = 'Invalid role';
              break;
          }
        },
          error: (err) => {
            console.error('Login failed', err);
            this.errorMsg = 'Invalid username or password';
            alert('Login failed. Please check your credentials and try again.');
          }
        });
      }
    }
}
        