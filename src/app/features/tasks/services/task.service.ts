import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, tap } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import type { Task, CreateTaskDto, UpdateTaskDto } from '../../../core/models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly api = inject(ApiService);

  private readonly _tasks$ = new BehaviorSubject<Task[]>([]);
  readonly tasks$ = this._tasks$.asObservable();

  loadTasks(projectId?: string) {
    const path = projectId ? `/tasks?projectId=${projectId}` : '/tasks';
    return this.api.get<Task[]>(path).pipe(
      tap(tasks => this._tasks$.next(tasks)),
    );
  }

  createTask(dto: CreateTaskDto) {
    return this.api.post<Task>('/tasks', dto).pipe(
      tap(task => this._tasks$.next([...this._tasks$.value, task])),
    );
  }

  updateTask(id: string, dto: UpdateTaskDto) {
    return this.api.patch<Task>(`/tasks/${id}`, dto).pipe(
      tap(updated =>
        this._tasks$.next(
          this._tasks$.value.map(t => (t.id === id ? updated : t)),
        ),
      ),
    );
  }

  deleteTask(id: string) {
    return this.api.delete<void>(`/tasks/${id}`).pipe(
      tap(() =>
        this._tasks$.next(this._tasks$.value.filter(t => t.id !== id)),
      ),
    );
  }
}
