import { Directive, Input, ElementRef, Renderer2, OnChanges, SimpleChanges } from '@angular/core';
import { BadgeColor, BadgeVariant, BadgeSize, BadgePosition } from './badge.types';

@Directive({
  selector: '[uiBadge]',
  standalone: true
})
export class UiBadgeDirective implements OnChanges {
  @Input('uiBadge') value: string | number = '';
  @Input() color: BadgeColor = 'primary';
  @Input() variant: BadgeVariant = 'solid';
  @Input() size: BadgeSize = 'md';
  @Input() hidden: boolean = false;
  @Input() icon: string | null = null;
  @Input() overlap: boolean = false;
  @Input() position: BadgePosition = 'top-right';

  private badgeElement: HTMLElement | null = null;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    this.updateBadge();
  }

  private updateBadge(): void {
    // Remove existing badge if it exists
    if (this.badgeElement) {
      this.badgeElement.remove();
      this.badgeElement = null;
      // Remove host class if it was added
      if (this.el.nativeElement.classList.contains('ui-badge-host')) {
        this.renderer.removeClass(this.el.nativeElement, 'ui-badge-host');
      }
    }

    // If hidden, don't create a new badge
    if (this.hidden) {
      return;
    }

    // Create badge element
    this.badgeElement = this.renderer.createElement('span');
    this.renderer.addClass(this.badgeElement, 'ui-badge');
    this.renderer.addClass(this.badgeElement, `ui-badge--${this.color}`);
    this.renderer.addClass(this.badgeElement, `ui-badge--${this.variant}`);
    this.renderer.addClass(this.badgeElement, `ui-badge--${this.size}`);

    // Add overlap class if needed
    if (this.overlap) {
      this.renderer.addClass(this.badgeElement, 'ui-badge--overlap');
      this.renderer.addClass(this.el.nativeElement, 'ui-badge-host');
    }

    // Add position class
    this.renderer.addClass(this.badgeElement, `ui-badge--${this.position}`);

    // Add content
    if (this.icon) {
      const iconElement = this.renderer.createElement('i');
      this.renderer.addClass(iconElement, 'ui-icon');
      this.renderer.addClass(iconElement, this.icon);
      this.renderer.appendChild(this.badgeElement, iconElement);
    } else if (this.value !== null && this.value !== undefined && this.value !== '') {
      const text = this.renderer.createText(String(this.value));
      this.renderer.appendChild(this.badgeElement, text);
    }

    // Append badge to host element
    this.renderer.appendChild(this.el.nativeElement, this.badgeElement);
  }
}