import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="settings"><h1>Settings</h1></div>`,
  styles: [`
    .settings { padding: 32px; }
    h1 { font-family: 'DM Serif Display', serif; }
  `],
})
export class SettingsComponent {}
