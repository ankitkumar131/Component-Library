import { NgModule } from '@angular/core';
import { ButtonComponent } from './button/ui-button.component';
import { BadgeComponent } from './badge/badge.component';
import { UiBadgeDirective } from './badge/badge.directive';

@NgModule({
  declarations: [],
  imports: [ButtonComponent, BadgeComponent, UiBadgeDirective],
  exports: [ButtonComponent, BadgeComponent, UiBadgeDirective],
})
export class UiComponentsModule {}

