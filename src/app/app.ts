import { Component, inject, signal } from '@angular/core';
import { NotificationComponent } from './components/notification/notification';
import { NotificationService } from './services/notification';

@Component({
  selector: 'app-root',
  imports: [NotificationComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('AngularNotify');

  protected notify = inject(NotificationService);
}
