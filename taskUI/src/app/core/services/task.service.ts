import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  // Base URL for the Task API
  //private apiUrl = 'https://localhost:44353/api/Task';

  //docker container url
  private apiUrl = 'http://localhost:5000/api/Task';

  // Inject HttpClient using inject() function
  private http = inject(HttpClient);

  // constructor is empty since we're using inject() for dependency injection
  constructor() { }

  // Get all tasks for the logged-in user
  getTasks() {

    return this.http.get<any[]>(`${this.apiUrl}`);
  }

  // Create a new task
  createTask(taskData: any) {

    return this.http.post<any>(`${this.apiUrl}`, taskData);
  }

  // Update an existing task
  updateTask(taskId: number, taskData: any) {

    return this.http.put<any>(`${this.apiUrl}/${taskId}`, taskData);
  }

  // Delete a task
  deleteTask(taskId: number) {
    
    return this.http.delete<any>(`${this.apiUrl}/${taskId}`);
  }


}
