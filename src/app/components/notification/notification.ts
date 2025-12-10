import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../services/notification';

@Component({
  selector: 'app-notification',
  imports: [CommonModule],
  templateUrl: 'notificaton.html',
  styleUrl: 'notificaton.css',
})
export class NotificationComponent {
  public service = inject(NotificationService);

  animateEnterFn(id: number) {
    console.log('Enter Animation Triggered for ID:', id);
    this.service.removeIfNotPinned(id);
  }
}
