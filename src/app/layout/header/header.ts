import { Component, EventEmitter, Output } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UserProfile } from '../../core/models/model';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  appName = 'LSCCopilot';
  user: UserProfile | null = null;
  // Output events for the buttons
  @Output() login = new EventEmitter<void>();
  @Output() logout = new EventEmitter<void>();
}
