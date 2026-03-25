import { Component, inject } from '@angular/core';
import { LoaderService } from '../../core/services/loader.service';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loading-spinner.component.html',
  styleUrl: './loading-spinner.component.css'
})
export class LoadingSpinnerComponent {
  
// Inject LoaderService to access loading state
  public loader = inject(LoaderService);

}
