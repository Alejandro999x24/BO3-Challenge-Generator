import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChallengeService } from '../../services/challenge.service';
import { Challenge } from '../../models/challenge';

@Component({
  selector: 'app-challenge-wheel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './challenge-wheel.html',
  styleUrl: './challenge-wheel.css'
})
export class ChallengeWheelComponent {
  challenge: Challenge | null = null;
  spinning = false;
  slotMap = '?';
  slotObjective = '?';
  slotRestriction = '?';

  constructor(
    private challengeService: ChallengeService,
    private cdr: ChangeDetectorRef
  ) {}

  async spin(): Promise<void> {
    if (this.spinning) return;
    this.spinning = true;
    this.challenge = null;
    this.slotMap = '?';
    this.slotObjective = '?';
    this.slotRestriction = '?';

    await this.challengeService.load();
    const result = this.challengeService.generateChallenge();
    console.log('Resultado:', result);

    const interval = setInterval(() => {
      this.slotMap = this.randomLabel('map');
      this.slotObjective = this.randomLabel('objective');
      this.slotRestriction = this.randomLabel('restriction');
      this.cdr.detectChanges();
    }, 80);

    setTimeout(() => {
      clearInterval(interval);
      this.slotMap = result.map.name;
      this.slotObjective = result.objective.label;
      this.slotRestriction = result.restriction.label;
      this.challenge = result;
      this.spinning = false;
      this.cdr.detectChanges();
    }, 2500);
  }

  private randomLabel(type: 'map' | 'objective' | 'restriction'): string {
    const maps = ['Kino', 'Origins', 'Moon', 'Ascension', 'Revelations', 'Der Eisendrache'];
    const objectives = ['Ronda 20', 'Ronda 50', 'Easter Egg', 'Todas las perks'];
    const restrictions = ['Sin Juggernog', 'Solo pared', 'Sin GobbleGums', 'Sin Pack-a-Punch'];
    if (type === 'map') return maps[Math.floor(Math.random() * maps.length)];
    if (type === 'objective') return objectives[Math.floor(Math.random() * objectives.length)];
    return restrictions[Math.floor(Math.random() * restrictions.length)];
  }

  copyChallenge(): void {
    if (!this.challenge) return;
    const text = `🎮 BO3 Challenge\nCódigo: ${this.challenge.code}\nMapa: ${this.challenge.map.name}\nObjetivo: ${this.challenge.objective.label}\nRestricción: ${this.challenge.restriction.label}`;
    navigator.clipboard.writeText(text);
  }
}