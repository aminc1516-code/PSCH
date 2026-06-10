# PsychCDS — Psychiatric Clinical Decision Support System

A full-stack psychiatric clinical decision support application built with React/TypeScript, Node.js/Express, and MongoDB.

---

## Architecture

```
psychcds/
├── backend/                 # Node.js + Express + TypeScript
│   └── src/
│       ├── models/          # Mongoose schemas (User, Patient, Assessment)
│       ├── routes/          # REST API endpoints
│       ├── middleware/       # JWT authentication
│       ├── services/        # Diagnostic engine + PDF generation
│       └── utils/           # Logger, seeder
├── frontend/                # React + TypeScript + Vite
│   └── src/
│       ├── pages/           # All page components
│       ├── store/           # Zustand state management
│       ├── utils/           # API client + client-side engine
│       ├── i18n/            # EN / FR / AR translations
│       └── types/           # TypeScript interfaces
└── docker-compose.yml
```

---

## Prerequisites

- Node.js ≥ 18
- MongoDB ≥ 6 (local or MongoDB Atlas)
- npm ≥ 9

---

## Quick Start

### 1. Clone and install

```bash
git clone <repo-url> psychcds
cd psychcds
npm install
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

### 2. Configure environment

```bash
cp backend/.env.example backend/.env
# Edit backend/.env with your MongoDB URI and JWT secrets
```

### 3. Seed the database

```bash
cd backend
npm run seed
```

Creates: `drsmith` / `Admin@12345`

### 4. Start development

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- Health check: http://localhost:5000/health

---

## Docker

```bash
docker-compose up -d
```

Access at http://localhost:5173

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Login |
| POST | /api/auth/register | Register |
| POST | /api/auth/refresh | Refresh token |
| GET | /api/auth/me | Current user |
| PATCH | /api/auth/me | Update profile |

### Patients
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/patients | List patients |
| POST | /api/patients | Create patient |
| GET | /api/patients/:id | Get patient |
| PATCH | /api/patients/:id | Update patient |
| DELETE | /api/patients/:id | Soft delete |
| GET | /api/patients/:id/summary | Patient summary + stats |

### Assessments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/assessments | List assessments |
| POST | /api/assessments | Create assessment |
| GET | /api/assessments/:id | Get assessment |
| PATCH | /api/assessments/:id | Update assessment |
| DELETE | /api/assessments/:id | Delete assessment |
| POST | /api/assessments/:id/run-engine | Run ICD-11 diagnostic engine |
| POST | /api/assessments/:id/confirm-diagnosis | Confirm diagnosis |
| GET | /api/assessments/patient/:id/progress | Symptom progress data |

### Reports
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/reports/assessment/:id/pdf | Download PDF report |

### Diagnostics
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/diagnostics/icd11 | Full ICD-11 database |
| POST | /api/diagnostics/run | Run engine with raw symptoms |
| GET | /api/diagnostics/icd11/:code | Get specific diagnosis |

---

## Diagnostic Engine

The system uses a **pure rules-based engine** — no AI, no machine learning, no LLMs.

### Algorithm

1. For each ICD-11 diagnosis in the database:
   - **Exclusion check**: if any exclusion symptom is present → skip
   - **Required criteria**: must match `minRequired` of the required symptoms
   - **Supporting criteria**: must match `minSupporting` of supporting symptoms
2. **Score calculation**:
   - Base score: `(totalMatched / totalCriteria) × 100`
   - Required bonus: `(reqMatched / reqRequired) × 20`
   - Severity bonus: `Σ (severity - 1) × 0.5` for matched symptoms
   - Capped at 99%
3. **Confidence**: High ≥ 75%, Moderate ≥ 55%, Low < 55%
4. Results sorted by score descending

### ICD-11 Codes Included

| Code | Diagnosis |
|------|-----------|
| 6A70 | Major Depressive Disorder |
| 6A71 | Recurrent Depressive Disorder |
| 6A73 | Persistent Depressive Disorder (Dysthymia) |
| 6A80 | Bipolar Type I Disorder |
| 6A81 | Bipolar Type II Disorder |
| 6A00 | Schizophrenia |
| 6A20 | Schizoaffective Disorder |
| 6A24 | Acute and Transient Psychotic Disorder |
| 6B00 | Generalised Anxiety Disorder |
| 6B01 | Panic Disorder |
| 6B04 | Social Anxiety Disorder |
| 6B41 | Post-Traumatic Stress Disorder |
| 6B72 | Obsessive-Compulsive Disorder |
| 6C90 | Alcohol Dependence |
| 6A60 | ADHD - Predominantly Inattentive |

---

## Assessment Categories

13 categories covering 80+ symptoms:

- **Sleep**: Insomnia, Hypersomnia, Early awakening, Nightmares, etc.
- **Appetite & Eating**: Appetite changes, Weight gain/loss, Binge eating, etc.
- **Mood**: Sadness, Depressed mood, Euphoria, Anhedonia, etc.
- **Anxiety**: Excessive worry, Panic attacks, Social anxiety, etc.
- **Speech**: Normal/Rapid/Slow/Pressured, Mutism, Incoherence, etc.
- **Thought Process**: Flight of ideas, Circumstantial, Disorganized, etc.
- **Thought Content**: Delusions, Paranoia, Suicidal ideation, etc.
- **Perception**: Hallucinations (auditory, visual, tactile), Depersonalization
- **Behavior**: Aggression, Social withdrawal, Hyperactivity, etc.
- **Cognition**: Memory problems, Attention deficit, Disorientation
- **Substance Use**: Alcohol, Cannabis, Cocaine, Opioids, Tobacco
- **Risk Assessment**: Suicide risk, Self-harm, Violence risk ⚠️
- **Functional Impairment**: Work, School, Family, Relationships

Each symptom has: Present/Absent · Severity (1-5) · Duration · Frequency · Clinical notes

---

## Security

- JWT access tokens (8h) + refresh tokens (7d)
- Bcrypt password hashing (12 rounds)
- Helmet.js security headers
- CORS with origin whitelist
- Rate limiting (100 req/15min)
- All routes require authentication
- Soft-delete for patients (data retained)

---

## Features

- ✅ Complete psychiatric assessment form (13 categories, 80+ symptoms)
- ✅ Rules-based ICD-11 diagnostic engine (no AI)
- ✅ Confidence scoring with explanation
- ✅ Manual diagnosis confirmation
- ✅ Symptom progress charts (Recharts)
- ✅ Professional PDF reports (PDFKit server-side, jsPDF client-side fallback)
- ✅ Patient management with session history
- ✅ JWT authentication
- ✅ English / French / Arabic (RTL) support
- ✅ Responsive design
- ✅ High-risk automatic flagging
- ✅ Differential diagnoses
- ✅ Missing criteria display

---

## Demo Credentials

```
Username: drsmith
Password: Admin@12345
```
