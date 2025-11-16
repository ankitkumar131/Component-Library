import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiBadgeDirective } from './badge.directive';

@Component({
  template: `<button uiBadge="5">Test Button</button>`,
  standalone: true,
  imports: [UiBadgeDirective]
})
class TestComponent {}

describe('UiBadgeDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiBadgeDirective, TestComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should create a badge element', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('.ui-badge')).toBeTruthy();
    expect(compiled.textContent).toContain('Test Button');
  });
});