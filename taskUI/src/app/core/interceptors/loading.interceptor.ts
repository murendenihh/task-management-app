import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { LoaderService } from '../services/loader.service';

@Injectable()
// Interceptor to manage loading state during HTTP requests
export class LoadingInterceptor implements HttpInterceptor {

  // Inject LoaderService to control the loading state
  constructor(private loader: LoaderService) {}

  // Intercept HTTP requests to show the loader and hide it when the request completes
  intercept(req: HttpRequest<any>, next: HttpHandler):
    Observable<HttpEvent<any>> {
      
// Show the loader when an HTTP request is initiated
    this.loader.show();

    // Handle the HTTP request and hide the loader when the request completes, whether it succeeds or fails
    return next.handle(req).pipe(
      // Use finalize to ensure the loader is hidden after the request completes
      finalize(() => this.loader.hide())
    );
  }
}