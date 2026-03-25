import { Component, inject } from '@angular/core';
import { TaskService } from '../../core/services/task.service';
import { ReactiveFormsModule,Validators,FormBuilder, FormGroup } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { ToastService } from '../../core/services/toast.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [ReactiveFormsModule, DatePipe, CommonModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {

  // Array to hold tasks
  tasks: any[] = [];
  errorMessage = '';
 // editingTaskId: number | null = null;
  showModal = false;
  isEditMode = false;
  selectedTaskId: number | null = null;
  filter: 'all' | 'active' | 'completed' = 'all';
// Reactive form for creating/updating tasks
  taskForm!: FormGroup;

  // Pagination properties
  currentPage = 1;
  pageSize = 5;

  // Inject TaskService and FormBuilder using inject() function
  private taskService = inject(TaskService);
  private fb = inject(FormBuilder);
  private toastService = inject(ToastService);

  
// Load tasks when component initializes
  constructor() {
   
  }

// Load tasks when component initializes
  ngOnInit() {
    this.loadTasks();

    // Reactive form for creating/updating tasks
  this.taskForm = this.fb.group({
    id: [0],
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(5)]],
    isCompleted: [false]
  });

  }

  // Getter to filter tasks based on the selected filter option
  get filteredTasks() {
  switch (this.filter) {
    case 'active':
      return this.tasks.filter(t => !t.isCompleted);
    case 'completed':
      return this.tasks.filter(t => t.isCompleted);
    default:
      return this.tasks;
  }
}

// Getter to get the tasks for the current page based on pagination
 get paginatedTasks() {
  const filtered = this.filteredTasks;

  const start = (this.currentPage - 1) * this.pageSize;
  const end = start + this.pageSize;

  return filtered.slice(start, end);
}
// Getter to calculate the total number of pages based on the filtered tasks and page size
get totalPages(): number {

  return Math.ceil(this.filteredTasks.length / this.pageSize);
}

// Load tasks from the server
   loadTasks() {

    this.taskService.getTasks()
      .subscribe(res => this.tasks = res);
      console.log("Tasks loaded:",this.tasks);
  }

  // Open the modal for creating a new task
   openCreateModal() {
    this.isEditMode = false;
    this.selectedTaskId = null;
    this.taskForm.reset({ isCompleted: false });
    this.showModal = true;
  }

// Open the modal for editing an existing task
  openEditModal(task: any) {
    this.isEditMode = true;
    this.selectedTaskId = task.id;

    this.taskForm.patchValue({
      id: task.id,
      title: task.title,
      description: task.description,
      isCompleted: task.isCompleted
    });

    this.showModal = true;
  }

  // Close the modal
  closeModal() {
    this.showModal = false;
  }

  // Add/update task
  addTask() {
    // Validate the form before submitting
    if (this.taskForm.invalid) return;

    // If editingTaskId is set, update the existing task instead of creating a new one
     if (this.isEditMode && this.selectedTaskId) {

      this.taskService.updateTask(this.selectedTaskId, this.taskForm.value)
        .subscribe({

      next: () => {
        // Show success toast message
        this.toastService.show('Task updated successfully!', 'success');
        // On successful task creation, reload the tasks and reset the form
        this.loadTasks();
        this.closeModal();
       // this.resetForm();
      },
      error: (err) => {

        // Handle different error scenarios based on the status code and error response
        if (err.error && err.status === 400) {

          const errors = err.error;
       // Get first error message
          const firstKey = Object.keys(errors)[0];
          this.errorMessage = errors[firstKey][0];
        } else if (err.status === 500) {

          this.errorMessage = err.error.message;
        } else {
          // Show error toast message
          this.toastService.show('Failed to update task', 'error');

         // this.errorMessage = "Failed to update task.";
        }
        console.log('Error updating task:', err);
      }
    });

    } else {
    // Create a new task using the TaskService and handle the response
    this.taskService.createTask(this.taskForm.value).subscribe({

      next: () => {
        // Show success toast message
         this.toastService.show('Task created successfully!', 'success');
        // On successful task creation, reload the tasks and reset the form
        this.loadTasks();
        this.closeModal();
       // this.resetForm();
      },
      error: (err) => {

        // Handle different error scenarios based on the status code and error response
        if (err.error && err.status === 400) {

          const errors = err.error;
       // Get first error message
          const firstKey = Object.keys(errors)[0];
          this.errorMessage = errors[firstKey][0];
        } else if (err.status === 500) {

          this.errorMessage = err.error.message;
        } else {
          // Show error toast message
          this.toastService.show('Failed to create task', 'error');

          //this.errorMessage = "Failed to create task.";
        }
        console.log('Error creating task:', err);
      }
    });
  }
   
  }

  // Toggle task completion status with optimistic UI update
  toggleCompletion(task: any) {

  const oldValue = task.isCompleted;

  // Optimistic update
  task.isCompleted = !task.isCompleted;

  this.taskService.updateTask(task.id, {
    id: task.id,  
    title: task.title,
    description: task.description,
    isCompleted: task.isCompleted
  }).subscribe({
    next: () => {
      this.toastService.show(
        task.isCompleted ? 'Marked as completed' : 'Marked as active',
        'success'
      );
    },
    error: () => {
      // rollback
      task.isCompleted = oldValue;
      this.toastService.show('Update failed. Reverted.', 'error');
    }
  });
}

  // Edit an existing task
  //edit(task: any) {
  //  console.log("Editing task:", task);
  //   this.editingTaskId = task.id;

  //   this.taskForm.patchValue({
  //     id: task.id,
  //     title: task.title,
  //     description: task.description,
  //     isCompleted: task.isCompleted
  //   });
   
  // }

  // Delete a task
  delete(id: number) {
    this.taskService.deleteTask(id).subscribe({
      next: () => {
        // Show success toast message
         this.toastService.show('Task deleted!', 'success');
       // this.loadTasks();
        this.tasks = this.tasks.filter(task => task.id !== id);
       // console.log("Deleted successfully");
      },
      error: (err) => {
        // Show error toast message
        this.toastService.show('Delete failed', 'error');
        console.error('Error deleting task:', err);
      }
    });
  }

  /* resetForm() {
    this.taskForm.reset({
      title: '',
      description: '',
     isCompleted: false
    });
    this.editingTaskId = null;
  } */

}
