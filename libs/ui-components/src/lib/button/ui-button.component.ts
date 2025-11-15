import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonType, ButtonSize } from './ui-button.types';

@Component({
  selector: 'ui-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ui-button.component.html',
  styleUrl: './ui-button.component.scss',
})
export class ButtonComponent {
  @Input() text: string = '';
  @Input() type: ButtonType = 'primary';
  @Input() size: ButtonSize = 'md';
  @Input() disabled: boolean = false;
  @Input() customColor?: string; // Optional custom color for the button
}

