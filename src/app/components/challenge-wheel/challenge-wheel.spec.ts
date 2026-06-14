import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChallengeWheel } from './challenge-wheel';

describe('ChallengeWheel', () => {
  let component: ChallengeWheel;
  let fixture: ComponentFixture<ChallengeWheel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChallengeWheel],
    }).compileComponents();

    fixture = TestBed.createComponent(ChallengeWheel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
