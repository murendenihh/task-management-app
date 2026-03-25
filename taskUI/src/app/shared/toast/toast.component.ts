import { Component, inject, OnInit } from '@angular/core';
import { ToastService, Toast } from '../../core/services/toast.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.css'
})
export class ToastComponent {

  private toastService = inject(ToastService);
  // Array to hold active toast messages
  toasts: Toast[] = [];

   ngOnInit(): void {
    // Subscribe to toast messages from the ToastService
    this.toastService.toast$.subscribe(toast => {
      this.toasts.push(toast);

      // Automatically remove the toast after 3 seconds
      setTimeout(() => {
        // Remove the oldest toast message from the array
        this.toasts.shift();
      }, 3000);
    });
  }

  // Method to get CSS class based on toast type
  getClass(type: string) {
    switch (type) {
      case 'success': return 'bg-green-600';
      case 'error': return 'bg-red-600';
      default: return 'bg-blue-600';
    }
  }

}
