import { Component } from '@angular/core';
import { WhaleTasksComponent } from './app/whale-tasks/whale-tasks.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [WhaleTasksComponent],
  template: `<app-whale-tasks />`,
})
export class AppComponent { }
