export interface Map {
  id: string;
  name: string;
  hasPackAPunch: boolean;
  hasPerks: boolean;
  hasShield: boolean;
  hasEasterEgg: boolean;
  hasMysteryBox: boolean;
  objectiveIds: string[];
  restrictionIds: string[];
}

export interface Objective {
  id: string;
  label: string;
  requiresPackAPunch: boolean;
  requiresPerks: boolean;
  requiresShield: boolean;
  requiresEasterEgg: boolean;
}

export interface Restriction {
  id: string;
  label: string;
  requiresPackAPunch: boolean;
  requiresPerks: boolean;
  incompatibleWith: string[];
}

export interface Challenge {
  id: string;
  code: string;
  map: Map;
  objective: Objective;
  restriction: Restriction;
  generatedAt: Date;
}export interface Challenge {}
