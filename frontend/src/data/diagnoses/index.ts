import { DiagnosisDefinition } from '../../types';

import { MOOD_DIAGNOSES } from './mood';
import { SCHIZOPHRENIA_DIAGNOSES } from './schizophrenia';
import { ANXIETY_DIAGNOSES } from './anxiety';
import { TRAUMA_DIAGNOSES } from './trauma';
import { OCD_DIAGNOSES } from './ocd';
import { SUBSTANCE_DIAGNOSES } from './substance';
import { NEURODEVELOPMENTAL_DIAGNOSES } from './neurodevelopmental';
import { PERSONALITY_DIAGNOSES } from './personality';
import { EATING_DIAGNOSES } from './eating';
import { SLEEP_DIAGNOSES } from './sleep';
import { IMPULSE_DISRUPTIVE_DIAGNOSES } from './impulse';
import { DISSOCIATIVE_DIAGNOSES } from './dissociative';
import { SOMATOFORM_DIAGNOSES } from './somatoform';
import { NEUROCOGNITIVE_DIAGNOSES } from './neurocognitive';
import { PARAPHILIC_DIAGNOSES } from './paraphilic';
import { SEXUAL_DIAGNOSES } from './sexual';
import { DISRUPTIVE_DIAGNOSES } from './disruptive';
import { ELIMINATION_DIAGNOSES } from './elimination';

export const DIAGNOSES: DiagnosisDefinition[] = [
  ...MOOD_DIAGNOSES,
  ...SCHIZOPHRENIA_DIAGNOSES,
  ...ANXIETY_DIAGNOSES,
  ...TRAUMA_DIAGNOSES,
  ...OCD_DIAGNOSES,
  ...SUBSTANCE_DIAGNOSES,
  ...NEURODEVELOPMENTAL_DIAGNOSES,
  ...PERSONALITY_DIAGNOSES,
  ...EATING_DIAGNOSES,
  ...SLEEP_DIAGNOSES,
  ...IMPULSE_DISRUPTIVE_DIAGNOSES,
  ...DISSOCIATIVE_DIAGNOSES,
  ...SOMATOFORM_DIAGNOSES,
  ...NEUROCOGNITIVE_DIAGNOSES,
  ...PARAPHILIC_DIAGNOSES,
  ...SEXUAL_DIAGNOSES,
  ...DISRUPTIVE_DIAGNOSES,
  ...ELIMINATION_DIAGNOSES,
];
