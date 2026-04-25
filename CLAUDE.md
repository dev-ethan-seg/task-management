# Task Management SaaS — Angular 17+ Learning Project

## Purpose

Production Angular 17+ app built to learn Angular before migrating it to React/TypeScript/Redux/Redux-Sagas/RsBuild/MSW. The developer is a React/Redux expert. Every convention here is cross-referenced to its React equivalent where helpful. Backend: .NET REST API with JWT auth.

## Tech Stack

| Layer       | Technology                                           |
|-------------|------------------------------------------------------|
| Framework   | Angular 17+ — standalone components, no NgModules    |
| Styling     | SCSS (BEM)                                           |
| State       | Angular Signals + RxJS BehaviorSubject               |
| Forms       | Angular Reactive Forms                               |
| HTTP        | Angular HttpClient + functional interceptors         |
| Testing     | Jest, Angular Testing Library, HttpTestingController |
| Mocking     | MSW (Mock Service Worker)                            |
| Backend     | .NET Web API at `http://localhost:5000`              |
| Build       | Angular CLI (esbuild)                                |
| Linting     | ESLint + angular-eslint                              |

## Folder Structure

```
src/app/
  core/               # Singleton services, interceptors, guards — never feature-specific
    guards/           # auth.guard.ts, role.guard.ts
    interceptors/     # auth.interceptor.ts, error.interceptor.ts
    models/           # Task, User, Project interfaces
    services/         # AuthService, ApiService, UserService
  features/           # One folder per route-level feature
    auth/             # login, register pages + auth-specific components
    tasks/            # task list, task detail, task form
    projects/         # project dashboard
    settings/         # user settings
  layout/             # Shell: AppLayoutComponent, NavbarComponent, SidebarComponent
  shared/             # Reusable dumb components, pipes, directives
    components/       # ButtonComponent, ModalComponent, BadgeComponent
    directives/       # AutofocusDirective, TooltipDirective
    pipes/            # DateFormatPipe, TruncatePipe
```

Each `features/*` folder contains: `pages/`, `components/`, `services/`, `types/`, `*.routes.ts`.

## Commands

```bash
ng serve                              # Dev server → http://localhost:4200
ng build                              # Production build
ng test                               # Jest in watch mode
ng test --no-watch --coverage         # CI run + coverage report
ng lint                               # ESLint
ng lint --fix                         # Auto-fix lint issues
npx tsc --noEmit                      # Type-check without emitting
ng generate component path/name --standalone  # Scaffold component
```

## Code Conventions

- **Standalone only** — `standalone: true` on every component. No NgModules.
- **Strict TypeScript** — `strict: true`. No `any`. Use `unknown` + narrowing or explicit interfaces.
- **OnPush everywhere** — `changeDetection: ChangeDetectionStrategy.OnPush` on all components.
- **Signals for local state** — `signal()`, `computed()`, `effect()`. Not class properties.
- **BehaviorSubject for shared state** — services expose `readonly data$: Observable<T>`.
- **Reactive Forms only** — no template-driven forms for anything non-trivial.
- **trackBy required** — every `@for` must have a `track` expression.
- **No subscription leaks** — use `async` pipe or `takeUntilDestroyed()`. Never raw `.subscribe()` without cleanup.
- **inject() over constructor DI** — use `inject(ServiceClass)` in the inject context.
- **BEM SCSS** — one `.scss` file per component, `block__element--modifier` naming.
- **HTTP in services only** — components never call `HttpClient` directly.
- **environment.ts for all config** — no hardcoded URLs or keys.

## Angular → React Concept Mapping

| React | Angular | Notes |
|-------|---------|-------|
| `useState(val)` | `signal(val)` | Read: `count()`. Write: `count.set(1)` |
| `useReducer` | service + `BehaviorSubject` | Service methods are reducers |
| `useEffect(() => {}, [])` | `ngOnInit()` | One-time side effect on mount |
| `useEffect(() => {}, [dep])` | `effect()` | Reruns when signals change |
| Cleanup fn from `useEffect` | `takeUntilDestroyed()` | Prevents observable memory leaks |
| `useMemo` | `computed()` | Derived signal, auto-memoized |
| `useRef` | `@ViewChild()` / `ElementRef` | DOM reference |
| `useContext` / Context API | `inject(ServiceClass)` | DI pulls from provider tree |
| Redux store | `BehaviorSubject` in a service | Service owns state + transitions |
| Redux slice reducers | Service methods | Methods mutate `BehaviorSubject` |
| Redux-Saga `takeLatest` | RxJS `switchMap` | Cancels previous in-flight request |
| Redux-Saga `takeEvery` | RxJS `mergeMap` | All requests run concurrently |
| Redux-Saga `all([])` | RxJS `forkJoin([])` | Wait for multiple observables |
| `<Route>` config | `app.routes.ts` Routes array | `loadComponent` for lazy loading |
| Route `loader` | `ResolveFn` resolver | Pre-fetch data before activation |
| Route `beforeEnter` guard | `CanActivateFn` | `inject(Router)` to redirect |
| `React.lazy` + `Suspense` | `loadComponent: () => import(...)` | Per-route lazy loading |
| `React.memo` | `OnPush` + immutable inputs | Skip CD unless inputs/signals change |
| JSX | Angular templates | `@if`, `@for`, `@switch` block syntax |
| `{children}` prop | `<ng-content>` | Content projection |
| Named slots | `<ng-content select="[slot]">` | Attribute-based slot selection |
| Render props / HOC | Structural directives | `*appFeatureFlag` pattern |

## Testing

- **Unit**: Jest + `TestBed`. Services use `HttpTestingController`.
- **Components**: `@testing-library/angular` — test from the user's perspective.
- **Integration**: MSW intercepts HTTP at network level for feature tests.
- **Location**: co-located — `task-list.component.spec.ts` next to `task-list.component.ts`.
- **Coverage target**: 80% statements (enforced in CI).

```typescript
// HTTP service test pattern
it('fetches tasks', () => {
  service.getTasks().subscribe(r => expect(r).toEqual(mockTasks));
  httpCtrl.expectOne('/api/tasks').flush(mockTasks);
});
```

## Commits

[Conventional Commits](https://www.conventionalcommits.org/) — `type(scope): message`

Types: `feat` `fix` `refactor` `test` `docs` `style` `chore` `perf`

```
feat(tasks): add drag-and-drop board reordering
fix(auth): resolve refresh token race condition
test(tasks): add MSW integration test for task creation
```

## Agents

| Agent | Purpose |
|-------|---------|
| `angular-mentor` | Explains Angular concepts from a React developer's perspective |
| `migration-advisor` | Produces structured React migration plans for any Angular code |
| `code-reviewer` | Reviews Angular code for production quality and best practices |

Invoke via: `claude --agent angular-mentor "explain Angular DI"`
