import { Component, inject } from '@angular/core';
import { FormBuilder, Validators,ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  // Dependency injection using inject() function
  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  errorMessage = '';

  isLoading = false;

  // Reactive form for login
  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  constructor() {}

  // Handle form submission
  submit() {
    if (this.loginForm.invalid) return;

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.loginForm.value)
      .subscribe({
        next: (res: any) => {
          this.authService.saveTokens(res.token, res.refreshToken);
          this.router.navigate(['/dashboard']);
         console.log('Login successful, tokens saved:', res.token, res.refreshToken);
        },
        error: (err) => {

          this.errorMessage = 'Invalid email or password';
          this.isLoading = false;
          console.log('Login error:', err);
        }
      });
  }
    

}
