import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [AsyncPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="task-list">
      <h1 class="task-list__title">My Tasks</h1>
      @for (task of tasks$ | async; track task.id) {
        <div class="task-list__item">{{ task.title }}</div>
      } @empty {
        <p class="task-list__empty">No tasks yet.</p>
      }
    </div>
  `,
  styleUrl: './task-list.component.scss',
})
export class TaskListComponent implements OnInit {
  private readonly taskService = inject(TaskService);
  readonly tasks$ = this.taskService.tasks$;

  ngOnInit() {
    this.taskService.loadTasks().subscribe();
  }
}
