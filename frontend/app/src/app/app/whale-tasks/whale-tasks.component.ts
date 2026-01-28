import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  TasksService,
  WhaleTask,
  WhaleTaskPriority,
  WhaleTaskStatus,
} from '../services/tasks.service';

@Component({
  selector: 'app-whale-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './whale-tasks.component.html',
  styleUrls: ['./whale-tasks.component.css'],
})
export class WhaleTasksComponent implements OnInit, OnDestroy {
  tasks: WhaleTask[] = [];
  loading = false;
  error = '';

  // ===== Form model =====
  title = '';
  status: WhaleTaskStatus = 'todo';
  priority: WhaleTaskPriority = 'medium';

  // ===== Edit state =====
  editingId: number | null = null;

  // ===== Confirm Modal (Delete) =====
  confirmOpen = false;
  confirmTitle = 'Confirm';
  confirmMessage = '';
  private confirmTaskId: number | null = null;

  // ===== Success Modal =====
  successOpen = false;
  successMessage = '';
  private successTimer: any = null;

  constructor(private tasksService: TasksService) { }

  ngOnInit(): void {
    this.loadTasks();
  }

  ngOnDestroy(): void {
    if (this.successTimer) clearTimeout(this.successTimer);
  }

  // ===== Load =====
  loadTasks() {
    this.loading = true;
    this.error = '';

    this.tasksService.getAll().subscribe({
      next: (rows) => {
        this.tasks = rows;
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.message || 'Failed to load tasks';
        this.loading = false;
      },
    });
  }

  // ===== Form helpers =====
  resetForm() {
    this.title = '';
    this.status = 'todo';
    this.priority = 'medium';
    this.editingId = null;
  }

  startEdit(t: WhaleTask) {
    this.editingId = t.id;
    this.title = t.title;
    this.status = t.status;
    this.priority = t.priority;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ===== Success modal =====
  private showSuccess(message: string) {
    this.successMessage = message;
    this.successOpen = true;

    if (this.successTimer) clearTimeout(this.successTimer);
    this.successTimer = setTimeout(() => {
      this.successOpen = false;
      this.successMessage = '';
    }, 3000);
  }

  closeSuccess() {
    this.successOpen = false;
    this.successMessage = '';
    if (this.successTimer) clearTimeout(this.successTimer);
  }

  // ===== Confirm modal (Delete) =====
  askDelete(id: number) {
    if (this.loading) return;

    this.confirmTaskId = id;
    this.confirmTitle = 'Delete Task';
    this.confirmMessage = `Are you sure you want to delete task #${id}?`;
    this.confirmOpen = true;
  }

  cancelConfirm() {
    this.confirmOpen = false;
    this.confirmTaskId = null;
  }

  confirmDelete() {
    const id = this.confirmTaskId;
    if (id === null) return;

    // close confirm first
    this.confirmOpen = false;
    this.confirmTaskId = null;

    this.loading = true;
    this.error = '';

    this.tasksService.delete(id).subscribe({
      next: () => {
        this.showSuccess(`Deleted task #${id} ✅`);
        this.loadTasks();
      },
      error: (err) => {
        this.error = err?.message || 'Delete failed';
        this.loading = false;
      },
    });
  }

  // ===== Create / Update =====
  submit() {
    if (this.loading) return;

    this.error = '';
    const payload = {
      title: this.title.trim(),
      status: this.status,
      priority: this.priority,
    };

    if (!payload.title) {
      this.error = 'Title is required';
      return;
    }

    this.loading = true;

    // CREATE
    if (this.editingId === null) {
      this.tasksService.create(payload).subscribe({
        next: () => {
          this.showSuccess('Created task successfully ✅');
          this.resetForm();
          this.loadTasks();
        },
        error: (err) => {
          this.error = err?.error?.error || err?.message || 'Create failed';
          this.loading = false;
        },
      });
      return;
    }

    // UPDATE
    const id = this.editingId;
    this.tasksService.update(id, payload).subscribe({
      next: () => {
        this.showSuccess(`Updated task #${id} successfully ✅`);
        this.resetForm();
        this.loadTasks();
      },
      error: (err) => {
        this.error = err?.error?.error || err?.message || 'Update failed';
        this.loading = false;
      },
    });
  }

  // เดิม remove() -> เรียก askDelete
  remove(id: number) {
    this.askDelete(id);
  }

  // ===== UI class helpers =====
  badgeClass(status: WhaleTaskStatus) {
    return {
      todo: 'badge badge-todo',
      doing: 'badge badge-doing',
      done: 'badge badge-done',
    }[status];
  }

  priorityClass(p: WhaleTaskPriority) {
    return {
      low: 'pill pill-low',
      medium: 'pill pill-medium',
      high: 'pill pill-high',
    }[p];
  }
}
