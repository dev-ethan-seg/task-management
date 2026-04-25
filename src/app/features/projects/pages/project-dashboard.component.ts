import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-project-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="project-dashboard"><h1>Projects</h1></div>`,
  styles: [`
    .project-dashboard { padding: 32px; }
    h1 { font-family: 'DM Serif Display', serif; }
  `],
})
export class ProjectDashboardComponent {}
