# SkillSaathi AI

**Your Skills. Your Future. Your Family's Confidence.**

SkillSaathi AI is an AI-powered vocational career counselling and family decision-support platform for India. The platform helps students identify vocational opportunities, improves parental understanding of career options, and provides reliable, evidence-based information about courses, training providers, and career outcomes.

## Architecture

The application follows a **5-layer client-server architecture**:

1. **Presentation Layer** - React + Vite frontend with Tailwind CSS, shadcn/ui components
2. **Application/API Layer** - Express.js backend with REST API
3. **Business Logic Layer** - Services containing core business rules
4. **AI Integration Layer** - Google Gemini API for conversational counselling
5. **Data Storage Layer** - MongoDB Atlas with 11 collections

## Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, Vite, Tailwind CSS, shadcn/ui, React Router |
| **Backend** | Node.js, Express.js, MongoDB Atlas (Mongoose) |
| **Database** | MongoDB Atlas |
| **AI** | Google Gemini API (backend-only) |
| **Styling** | Tailwind CSS with design tokens |
| **Authentication** | JWT in HttpOnly cookies |
| **Deployment** | Frontend: Vercel | Backend: Render | Database: MongoDB Atlas |

## Getting Started - Phase 1

### Prerequisites

- Node.js v18+
- Git configured
- MongoDB Atlas account
- Google Gemini API key

### Installation

```bash
# 1. Install frontend dependencies
cd client
npm install

# 2. Install backend dependencies
cd server
npm install

# 3. Start development servers
# Frontend (port 5173)
cd client
npm run dev

# Backend (port 5000)
cd server
npm run dev
```

### Environment Variables

- `client/.env.example` - Frontend API base URL
- `server/.env.example` - Backend MongoDB, Gemini, JWT secrets

### Verification

- Frontend: `npm run dev` → Vite on port 5173 ✅
- Backend: `npm run dev` → Express on port 5000 ✅
- Health check: `GET http://localhost:5000/api/v1/health` ✅
- `.gitignore` properly excludes secrets and dependencies ✅

## Documentation

- [PROJECT_REQUIREMENT_DOCUMENT.md](docs/PROJECT_REQUIREMENT_DOCUMENT.md) - Project overview and requirements
- [ARCHITECTURE.md](docs/ARCHITECTURE.md) - System architecture and design
- [DATABASE_SCHEMA.md](docs/DATABASE_SCHEMA.md) - MongoDB schema and collections
- [API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md) - API endpoints and access control
- [RULES.md](docs/RULES.md) - Development rules and security guidelines
- [PHASES.md](docs/PHASES.md) - Phase roadmap and dependencies
- [DESIGN.md](docs/DESIGN.md) - UI/UX design specifications

## Key Principles

- **Never expose Gemini API keys in frontend** - all AI calls go through backend
- **JWT stored in Secure HttpOnly cookies** - never in localStorage
- **Environment variables for secrets** - never commit real `.env` files
- **CORS configured for explicitly allowed origins** with credentials
- **All inputs validated with Zod on backend** - never trust frontend-only validation
- **Role-based authorization on backend only**
- **Evidence-based career information** - no fabricated statistics
- **Multilingual support**: English, Bengali, Hindi as initial languages