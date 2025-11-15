import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonComponent } from './ui-button.component';

describe('ButtonComponent', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the text input', () => {
    component.text = 'Click Me';
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    expect(button.textContent.trim()).toBe('Click Me');
  });

  it('should apply default type and size', () => {
    const button = fixture.nativeElement.querySelector('button');
    expect(button.classList.contains('ui-btn--primary')).toBe(true);
    expect(button.classList.contains('ui-btn--md')).toBe(true);
  });

  it('should apply custom type', () => {
    component.type = 'danger';
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    expect(button.classList.contains('ui-btn--danger')).toBe(true);
  });

  it('should apply custom size', () => {
    component.size = 'lg';
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    expect(button.classList.contains('ui-btn--lg')).toBe(true);
  });

  it('should disable the button when disabled is true', () => {
    component.disabled = true;
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    expect(button.disabled).toBe(true);
  });

  it('should apply custom color when provided', () => {
    component.customColor = '#ff5733';
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    expect(button.classList.contains('ui-btn--custom')).toBe(true);
    expect(button.style.getPropertyValue('--ui-custom-color')).toBe('#ff5733');
  });
});

