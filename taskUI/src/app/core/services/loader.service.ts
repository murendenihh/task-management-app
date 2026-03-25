import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {

  constructor() { }

// BehaviorSubject to manage loading state
  private loadingSubject = new BehaviorSubject<boolean>(false);
  // Observable to allow components to subscribe to loading state changes
  loading$ = this.loadingSubject.asObservable();

  // Method to show the loader
  show() {
    // Set loading state to true to show the loader
    this.loadingSubject.next(true);
  }

// Method to hide the loader
  hide() {
    // Set loading state to false to hide the loader
    this.loadingSubject.next(false);
  }
}
