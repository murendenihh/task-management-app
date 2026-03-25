import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

// Interface to define the structure of a toast message
export interface Toast {
  message: string;
  type: 'success' | 'error' | 'info';
}

@Injectable({ providedIn: 'root' })
export class ToastService {

  // Subject to manage toast messages
  private toastSubject = new Subject<Toast>();
  // Observable to allow components to subscribe to toast messages
  toast$ = this.toastSubject.asObservable();

  // Method to show a toast message
  show(message: string, type: 'success' | 'error' | 'info' = 'info') {
    // Emit a new toast message to subscribers
    this.toastSubject.next({ message, type });
  }
}