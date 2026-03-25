import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  // Dependency injection using inject() function
  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  errorMessage = '';
  isLoading = false;

  registerForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]]
  });

  // Empty constructor since we're using inject() for dependency injection
  constructor(){}

  // Handle form submission
   submit() {
    if (this.registerForm.invalid) return;

    const { password, confirmPassword } = this.registerForm.value;

    if (password !== confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // Call the register method of AuthService with email and password
    this.authService.register({
      name: this.registerForm.value.name,
      email: this.registerForm.value.email,
      password: password
    })
    // Subscribe to the registration observable to handle success and error cases
    .subscribe({
      next: (res:any) => {

        this.router.navigate(['/login']);
        console.log('Registration successful:', res);
      },
      error: (err:any) => {

        if (err.status === 400) {

          this.errorMessage = err.error.message;

        } else {
          this.errorMessage = "Registratgion failed.";
        }

        this.isLoading = false;
        console.log('Registration error:', err);
      }
    });
  }
}
