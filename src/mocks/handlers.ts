import { http, HttpResponse } from 'msw';
import type { Task } from '../app/core/models/task.model';
import type { User } from '../app/core/models/user.model';

const mockUser: User = {
  id: '1',
  email: 'ethan@example.com',
  name: 'Ethan Segovia',
  role: 'admin',
  createdAt: new Date().toISOString(),
};

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Implement drag-and-drop board reordering',
    description: 'Wire CDK DragDrop to the task service BehaviorSubject.',
    status: 'in-progress',
    priority: 'high',
    projectId: 'proj-1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Fix refresh token race condition',
    description: 'Use switchMap in the auth interceptor.',
    status: 'backlog',
    priority: 'critical',
    projectId: 'proj-1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const handlers = [
  http.post('http://localhost:5000/api/auth/login', () =>
    HttpResponse.json({
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
    }),
  ),

  http.get('http://localhost:5000/api/users/me', () =>
    HttpResponse.json(mockUser),
  ),

  http.get('http://localhost:5000/api/tasks', () =>
    HttpResponse.json(mockTasks),
  ),

  http.post('http://localhost:5000/api/tasks', async ({ request }) => {
    const body = await request.json() as Partial<Task>;
    const task: Task = {
      id: String(Date.now()),
      title: body['title'] ?? 'Untitled',
      description: body['description'],
      status: body['status'] ?? 'backlog',
      priority: body['priority'] ?? 'medium',
      projectId: body['projectId'] ?? 'proj-1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    return HttpResponse.json(task, { status: 201 });
  }),
];
