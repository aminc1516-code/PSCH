# Phase 11: UI Expansion & Diagnostics Display

## 1. UI Store & Type Expansion
- `[x]` Add default factories for `Neurodevelopmental`, `Eating`, `Dissociative`, etc., in `src/store/index.ts`.
- `[x]` Add setters in `useAssessmentStore`.
- `[x]` Update `getAssessmentPayload` to include these new fields.

## 2. Form Expansion (`AssessmentPage.tsx`)
- `[x]` Add new symptom toggles in existing sections (e.g., Psychotic).
- `[x]` Add new sections for Neurodevelopmental, Eating, Dissociative, Impulse.

## 3. Diagnostics Display (`DiagnosticsPage.tsx`)
- `[x]` Filter out diagnoses with `< 5%` score.
- `[x]` Add a "Show More" button to reveal the sub-5% results.
