import { Injectable } from '@angular/core';
import { Challenge, Map, Objective, Restriction } from '../models/challenge';

@Injectable({
  providedIn: 'root'
})
export class ChallengeService {

  private maps: Map[] = [];
  private objectives: Objective[] = [];
  private restrictions: Restriction[] = [];
  private loaded = false;

  async load(): Promise<void> {
    if (this.loaded) return;
    try {
      const [maps, objectives, restrictions] = await Promise.all([
        fetch('data/maps.json').then(r => r.json()),
        fetch('data/objectives.json').then(r => r.json()),
        fetch('data/restrictions.json').then(r => r.json())
      ]);
      this.maps = maps;
      this.objectives = objectives;
      this.restrictions = restrictions;
      this.loaded = true;
      console.log('JSON cargados:', this.maps.length, this.objectives.length, this.restrictions.length);
    } catch (e) {
      console.error('Error cargando JSON:', e);
    }
  }

  generateChallenge(): Challenge {
    const map = this.getRandomMap();
    const objective = this.getValidObjective(map);
    const restriction = this.getValidRestriction(map, objective);

    return {
      id: crypto.randomUUID(),
      code: this.generateCode(map, objective, restriction),
      map,
      objective,
      restriction,
      generatedAt: new Date()
    };
  }

  private getRandomMap(): Map {
    return this.maps[Math.floor(Math.random() * this.maps.length)];
  }

  private getValidObjective(map: Map): Objective {
    const valid = this.objectives.filter(o => map.objectiveIds.includes(o.id));
    return valid[Math.floor(Math.random() * valid.length)];
  }

  private getValidRestriction(map: Map, objective: Objective): Restriction {
    const valid = this.restrictions.filter(r => {
      if (!map.restrictionIds.includes(r.id)) return false;
      if (r.requiresPerks && !map.hasPerks) return false;
      if (r.requiresPackAPunch && !map.hasPackAPunch) return false;
      if (r.incompatibleWith.includes(objective.id)) return false;
      if (objective.requiresPerks && r.id === 'sin_perks') return false;
      if (objective.requiresPackAPunch && r.id === 'sin_pack_a_punch') return false;
      if (objective.requiresShield && r.id === 'sin_comprar_puertas') return false;
      return true;
    });
    return valid[Math.floor(Math.random() * valid.length)];
  }

  private generateCode(map: Map, objective: Objective, restriction: Restriction): string {
    const timestamp = Date.now().toString(36).toUpperCase();
    const mapCode = map.id.substring(0, 3).toUpperCase();
    const objCode = objective.id.substring(0, 3).toUpperCase();
    const resCode = restriction.id.substring(0, 3).toUpperCase();
    return `${mapCode}-${objCode}-${resCode}-${timestamp}`;
  }
}