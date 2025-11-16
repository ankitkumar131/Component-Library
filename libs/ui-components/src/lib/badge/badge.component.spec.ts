import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BadgeComponent } from './badge.component';

describe('BadgeComponent', () => {
  let component: BadgeComponent;
  let fixture: ComponentFixture<BadgeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BadgeComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(BadgeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render badge with value', () => {
    component.value = '5';
    fixture.detectChanges();
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('.ui-badge')).toBeTruthy();
    expect(compiled.textContent).toContain('5');
  });

  it('should not render when hidden is true', () => {
    component.hidden = true;
    fixture.detectChanges();
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('.ui-badge')).toBeFalsy();
  });

  it('should apply correct classes based on inputs', () => {
    component.color = 'danger';
    component.variant = 'soft';
    component.size = 'lg';
    component.overlap = true;
    component.position = 'top-left';
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement;
    const badgeElement = compiled.querySelector('.ui-badge');
    expect(badgeElement.classList.contains('ui-badge--danger')).toBe(true);
    expect(badgeElement.classList.contains('ui-badge--soft')).toBe(true);
    expect(badgeElement.classList.contains('ui-badge--lg')).toBe(true);
    expect(badgeElement.classList.contains('ui-badge--overlap')).toBe(true);
    expect(badgeElement.classList.contains('ui-badge--top-left')).toBe(true);
  });
});