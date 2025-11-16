import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type BadgeColor = 'primary' | 'secondary' | 'danger' | 'success' | 'warning';
export type BadgeVariant = 'solid' | 'soft' | 'outline';
export type BadgeSize = 'sm' | 'md' | 'lg';
export type BadgePosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';

@Component({
  selector: 'ui-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './badge.component.html',
  styleUrl: './badge.component.scss',
})
export class BadgeComponent {
  @Input() value: string | number = '';
  @Input() color: BadgeColor = 'primary';
  @Input() variant: BadgeVariant = 'solid';
  @Input() size: BadgeSize = 'md';
  @Input() hidden: boolean = false;
  @Input() icon: string | null = null;
  @Input() overlap: boolean = false;
  @Input() position: BadgePosition = 'top-right';

  getBadgeClasses(): { [key: string]: boolean } {
    return {
      'ui-badge': true,
      [`ui-badge--${this.color}`]: true,
      [`ui-badge--${this.variant}`]: true,
      [`ui-badge--${this.size}`]: true,
      'ui-badge--overlap': this.overlap,
      [`ui-badge--${this.position}`]: true,
    };
  }

  shouldShowIcon(): boolean {
    return !!this.icon;
  }

  shouldShowValue(): boolean {
    return !this.icon && (this.value !== null && this.value !== undefined && this.value !== '');
  }
}