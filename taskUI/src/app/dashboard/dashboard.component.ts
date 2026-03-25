import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TaskService } from '../core/services/task.service';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  // Injecting services using the inject function
  private taskService = inject(TaskService);
  public authService = inject(AuthService);

  // Array to hold tasks
  tasks: any[] = [];
// Dashboard statistics
  total = 0;
  completed = 0;
  pending = 0;
  completionPercentage = 0;

   ngOnInit() {
    this.loadDashboardData();
  }

  // Method to load dashboard data including tasks and statistics
  loadDashboardData() {
    this.taskService.getTasks()
      .subscribe(res => {
        this.tasks = res;
        this.total = this.tasks.length;
        this.completed = this.tasks.filter(t => t.isCompleted === true).length;
        this.pending = this.total - this.completed;

        this.completionPercentage = this.total > 0 ? Math.round((this.completed / this.total) * 100) : 0;
      });
  }

  // Getter to get the 5 most recently added tasks
  get recentTasks() {
    return this.tasks.slice(0, 5);
  }

}
