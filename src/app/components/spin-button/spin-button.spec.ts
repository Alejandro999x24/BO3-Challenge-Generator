import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpinButton } from './spin-button';

describe('SpinButton', () => {
  let component: SpinButton;
  let fixture: ComponentFixture<SpinButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpinButton],
    }).compileComponents();

    fixture = TestBed.createComponent(SpinButton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
