import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChallengeResult } from './challenge-result';

describe('ChallengeResult', () => {
  let component: ChallengeResult;
  let fixture: ComponentFixture<ChallengeResult>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChallengeResult],
    }).compileComponents();

    fixture = TestBed.createComponent(ChallengeResult);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
