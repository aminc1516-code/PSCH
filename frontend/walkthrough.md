# Phase 11: UI Expansion & Diagnostics Threshold

The UI has been successfully updated to collect the new granular data required by the expanded diagnostic engine, and we've refined how the final results are displayed.

## 1. UI Store Expansion

We updated the global `zustand` state manager in `src/store/index.ts` to fully support the new symptom domains:
- Added `NeurodevelopmentalData` definitions, default factories, and state setters.
- Integrated the new state blocks into `useAssessmentStore` and the `AssessmentPayload` generator.

## 2. Form Expansion (`AssessmentPage.tsx`)

The main clinical assessment form now natively captures the new symptom dimensions:
- **Neurodevelopmental (Section 5B):** A brand new section to assess Social Reciprocity Deficits, Restricted/Repetitive Behaviors, Sensory Atypicalities, Intellectual/Adaptive Deficits, and Motor/Vocal Tics.
- **Eating Behaviors:** Added dedicated toggles for Binge Eating, Restrictive Eating/Fasting, and Food Avoidance.
- **Psychotic Spectrum:** Added the full suite of Schizotypal and Paranoia features (Eccentric Behavior, Magical Thinking, Ideas of Reference, Suspiciousness, Constricted Affect, Paranoid Ideation).

## 3. Diagnostics Display Enhancements (`DiagnosticsPage.tsx`)

As requested, we have cleaned up the results view:
- **5% Threshold:** The engine now automatically hides any diagnostic result that scores below `5%` match confidence.
- **Show More Toggle:** A "Show More (Scores < 5%)" button was added to the bottom of the lists. Clicking this will reveal the low-probability conditions if the clinician wishes to review them. This logic applies symmetrically to both the ICD-11 results and the DSM-5 crosswalk view.

## Verification

- `npm run build` completed successfully, ensuring perfect TypeSafety between the frontend UI and the engine models.
- All unit tests pass, confirming the engine continues to calculate math properly even with the new UI payloads attached.
