import { Component } from '@angular/core';
import { ChallengeWheelComponent } from './components/challenge-wheel/challenge-wheel';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ChallengeWheelComponent],
  template: `<app-challenge-wheel />`
})
export class App {}