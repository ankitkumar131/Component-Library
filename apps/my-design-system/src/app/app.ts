import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NxWelcome } from './nx-welcome';
import { ButtonComponent } from '../../../../libs/ui-components/src/lib/button/ui-button.component';
import { BadgeComponent } from '../../../../libs/ui-components/src/lib/badge/badge.component';
import { UiBadgeDirective } from '../../../../libs/ui-components/src/lib/badge/badge.directive';

@Component({
  imports: [ RouterModule, ButtonComponent, BadgeComponent, UiBadgeDirective],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'my-design-system';
  badgeVisible = true;
  notificationCount = 5;

  toggleBadge(event?: MouseEvent) {
    if (event) {
      event.stopPropagation();
    }
    this.badgeVisible = !this.badgeVisible;
  }
}
