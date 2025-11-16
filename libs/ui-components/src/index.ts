// Re-export existing component
export * from './lib/ui-components/ui-components';

// Re-export ButtonComponent
import { ButtonComponent } from './lib/button/ui-button.component';
export { ButtonComponent };

// Re-export types
export type { ButtonType, ButtonSize } from './lib/button/ui-button.types';

// Re-export BadgeComponent
import { BadgeComponent } from './lib/badge/badge.component';
export { BadgeComponent };

// Re-export UiBadgeDirective
import { UiBadgeDirective } from './lib/badge/badge.directive';
export { UiBadgeDirective };

// Re-export Badge types
export type { BadgeColor, BadgeVariant, BadgeSize, BadgePosition } from './lib/badge/badge.types';

// Re-export module
export { UiComponentsModule } from './lib/ui-components.module';
