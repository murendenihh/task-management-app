import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { LoadingSpinnerComponent } from "./shared/loading-spinner/loading-spinner.component";
import { ToastComponent } from "./shared/toast/toast.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, LoadingSpinnerComponent, ToastComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  //title = 'taskUI';
  authService = inject(AuthService);
  title = 'task manager app';
  //currentYear = new Date().getFullYear(); // added property
  public currentYear: number = new Date().getFullYear(); // added property

  logout() {

    this.authService.logout();
    window.location.href = '/login';
  }
}
