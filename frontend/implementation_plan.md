# Goal Description

The diagnostic engine has been successfully expanded to process over 300+ diagnoses across all major psychiatric domains (Neurodevelopmental, Psychotic, Mood, Anxiety, OCD, Trauma, Dissociative, Eating, Sleep, and Impulse Control). 

However, the **Assessment UI (AssessmentPage.tsx)** currently only collects data for the baseline set of symptoms. To feed the new engine rules, we must update the frontend form to collect all the new granular data points (e.g., restricted repetitive behaviors, skin picking, hoarding, binge eating, dissociative amnesia).

## Proposed Changes

### `src/store/index.ts`
We will update the Zustand global store to handle the expanded data payloads:
- Create `defaultNeurodevelopmental()` to initialise Autism, IDD, and Tic symptoms.
- Update `defaultPsychotic()` to include schizotypal/delusional symptoms (eccentric behavior, ideas of reference).
- Update `useAssessmentStore` state and setters to manage these new fields.

### `src/pages/AssessmentPage.tsx`
We will expand the monolithic assessment form to display the new symptom fields. This will involve:

1. **Expanding Existing Sections**:
   - **Psychotic Section:** Add eccentric behavior, magical thinking, ideas of reference, suspiciousness, constricted affect.
   - **Behavior Section:** Add impulse/disruptive behaviors (pyromania, kleptomania).

2. **Creating New Form Sections (`SectionCard`)**:
   - **Neurodevelopmental Section:** Social reciprocity deficits, repetitive behaviors, tics, intellectual/adaptive functioning deficits.
   - **Eating & Feeding Section:** Binge eating, food avoidance, restrictive eating, compensatory behaviors, pica.
   - **Dissociative Section:** Identity disruption, dissociative amnesia, depersonalisation/derealisation.
   - **Trauma & Stressor Section:** Expand current PTSD symptoms to cover complex PTSD features (affect dysregulation, negative self-concept).

## User Review Required

> [!WARNING]
> `AssessmentPage.tsx` is currently a single file that is approaching 1,000 lines of code. Adding all these new sections will likely push it well past 1,500 lines. 
> 
> **Option A:** I can continue to append the new sections directly to `AssessmentPage.tsx` to maintain the current pattern.
> **Option B:** I can refactor the form into smaller components (e.g., `<MoodSection />`, `<NeurodevelopmentalSection />`) and place them in a new `src/components/assessment/` folder before adding the new fields.

## Verification Plan

### Manual Verification
- Render the local dev server.
- Open the Assessment page and verify that the new sections (Neurodevelopmental, Eating, Dissociative) render correctly.
- Toggle symptoms in the new sections, hit "Run Diagnostic Engine", and verify that the engine successfully detects diagnoses like Autism or Bulimia Nervosa based on the UI input.
