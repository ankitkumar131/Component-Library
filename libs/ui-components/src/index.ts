// Re-export existing component
export * from './lib/ui-components/ui-components';

// Re-export ButtonComponent
import { ButtonComponent } from './lib/button/ui-button.component';
export { ButtonComponent };

// Re-export types
export type { ButtonType, ButtonSize } from './lib/button/ui-button.types';

// Re-export module
export { UiComponentsModule } from './lib/ui-components.module';
