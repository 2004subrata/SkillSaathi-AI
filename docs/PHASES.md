# SkillSaathi AI
## Development Phases and Implementation Roadmap

**File:** `PHASES.md`  
**Project:** SkillSaathi AI  
**Version:** 1.0  
**Status:** Initial Development Roadmap  
**Development Duration:** 24–48 Hours  
**Frontend:** React + Vite  
**Backend:** Node.js + Express.js  
**Database:** MongoDB Atlas  
**AI:** Gemini API  
**Deployment:** Vercel + Render

---

# 1. Introduction

## 1.1 Purpose

This document defines the development phases required to build SkillSaathi AI.

It divides the project into smaller, manageable development phases so that the team can implement, test and integrate features systematically.

Each phase includes:

- Objectives.
- Development tasks.
- Required files.
- Dependencies.
- Expected deliverables.
- Completion criteria.
- Testing requirements.

## 1.2 Development Strategy

SkillSaathi AI will follow an incremental development approach.

The application should become functional as early as possible rather than waiting until every feature is complete.

The development strategy follows these principles:

1. Establish the project foundation first.
2. Create the database and backend structure.
3. Build the essential frontend screens.
4. Implement authentication and user profiles.
5. Integrate the AI counselling engine.
6. Add career recommendations and outcome information.
7. Implement admin analytics and human escalation.
8. Test and deploy the application.
9. Prepare the hackathon demonstration.

The AI counselling workflow is the primary development priority because it demonstrates the central purpose of the project.

---

# 2. Overall Development Phases

The project will be divided into ten phases.

| Phase | Name | Priority |
|---|---|---|
| Phase 1 | Project Setup and Environment Configuration | P0 |
| Phase 2 | Database and Backend Foundation | P0 |
| Phase 3 | Frontend Foundation and UI Development | P0 |
| Phase 4 | Authentication and User Profile | P0 |
| Phase 5 | AI Counselling Integration | P0 |
| Phase 6 | Career Recommendation and Course Explorer | P0 |
| Phase 7 | Admin Dashboard and Analytics | P1 |
| Phase 8 | Human Counsellor and Feedback Module | P1 |
| Phase 9 | Multilingual Accessibility and Enhancements | P1 |
| Phase 10 | Testing, Deployment and Presentation | P0 |

P0 phases represent essential MVP functionality. P1 phases provide important supporting functionality and enhancements.

---

# 3. Phase 1 – Project Setup and Environment Configuration

**Priority:** P0  
**Estimated Duration:** 1–2 Hours

## 3.1 Objective

Establish the initial development environment and create the frontend and backend project structures.

## 3.2 Tasks

### A. Create Root Project

Create the main project directory:

```text
skillsaathi-ai/
```

Create the following folders:

```text
skillsaathi-ai/
├── client/
├── server/
├── docs/
├── package.json
├── .gitignore
└── README.md
```

### B. Frontend Setup

Inside `client`, initialise React with Vite.

Install:

- React.
- React DOM.
- React Router.
- Tailwind CSS.
- Axios.
- Lucide React.
- Recharts.

### C. Backend Setup

Inside `server`, initialise Node.js.

Install:

- Express.
- Mongoose.
- CORS.
- Dotenv.
- Zod.
- Bcrypt.
- JSON Web Token.
- Cookie Parser.
- Helmet.
- Express Rate Limit.
- Google GenAI SDK.

Install Nodemon as a development dependency.

### D. Environment Configuration

Create:

```text
client/.env.example
server/.env.example
```

Configure placeholders for:

Frontend:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

Backend:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

MONGODB_URI=
GEMINI_API_KEY=
JWT_SECRET=
JWT_EXPIRES_IN=1d
COOKIE_SECRET=
```

Never commit actual environment files containing secrets.

## 3.3 Required Files

```text
client/
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    └── main.jsx

server/
├── package.json
└── src/
    ├── app.js
    └── server.js
```

## 3.4 Deliverables

- Frontend application launches.
- Backend server launches.
- Dependencies installed.
- Environment variables configured.
- Root project structure created.

## 3.5 Completion Criteria

- [ ] Vite frontend runs successfully.
- [ ] Express backend runs successfully.
- [ ] Frontend and backend use separate directories.
- [ ] Environment files are configured.
- [ ] Git repository is initialised.
- [ ] `.gitignore` excludes secrets and dependencies.

---

# 4. Phase 2 – Database and Backend Foundation

**Priority:** P0  
**Estimated Duration:** 2–4 Hours

## 4.1 Objective

Create the backend architecture, connect MongoDB Atlas and implement the primary database models.

## 4.2 Tasks

### A. Backend Structure

Create the backend folders:

```text
server/src/
├── config/
├── models/
├── routes/
├── controllers/
├── services/
├── middleware/
├── validators/
├── prompts/
├── utils/
├── constants/
├── app.js
└── server.js
```

### B. MongoDB Connection

Create:

```text
config/database.js
```

Implement:

- MongoDB connection.
- Connection error handling.
- Connection success logging.
- Graceful application startup.

### C. Create Mongoose Models

Create the following models:

```text
models/
├── User.js
├── Profile.js
├── Course.js
├── TrainingProvider.js
├── CourseOffering.js
├── CareerOutcome.js
├── DataSource.js
├── Conversation.js
├── Message.js
├── CounsellorRequest.js
└── Feedback.js
```

Follow `DATABASE_SCHEMA.md`.

### D. Express Configuration

Create:

```text
app.js
server.js
```

Configure:

- Express JSON parsing.
- CORS.
- Helmet.
- Cookie parsing.
- API routing.
- Global error handling.
- Health-check endpoint.

### E. Initial Database Seed

Create a basic seed script for sample vocational courses.

Initial example courses:

- Electrician.
- Computer Hardware Technician.
- Electronics Technician.
- Fitter.

All qualification information must be checked before being presented as official.

Do not seed fabricated verified placement or earnings records.

## 4.3 Deliverables

- MongoDB successfully connected.
- Mongoose models created.
- Express middleware configured.
- Basic API routing working.
- Initial course records available.
- Health-check endpoint working.

## 4.4 Completion Criteria

- [ ] Database connection succeeds.
- [ ] All required initial models exist.
- [ ] MongoDB documents can be inserted and retrieved.
- [ ] Indexes are defined for important queries.
- [ ] Backend error middleware works.
- [ ] `/api/v1/health` returns a valid response.
- [ ] No database credentials are exposed.

---

# 5. Phase 3 – Frontend Foundation and UI Development

**Priority:** P0  
**Estimated Duration:** 3–5 Hours

## 5.1 Objective

Build the main user interface and establish the frontend routing and reusable component system.

The frontend should be mobile-first and easy to use for people with limited digital familiarity.

## 5.2 Tasks

### A. Global Layout

Create:

- Navbar.
- Footer.
- Sidebar.
- Dashboard layout.
- Page container.

### B. Reusable Components

Create:

```text
components/common/
├── Button.jsx
├── Input.jsx
├── Select.jsx
├── Card.jsx
├── Modal.jsx
├── Loader.jsx
├── EmptyState.jsx
└── ErrorMessage.jsx
```

### C. Main Pages

Create the following pages:

```text
pages/
├── Home.jsx
├── Login.jsx
├── Register.jsx
├── Onboarding.jsx
├── student/
│   └── StudentDashboard.jsx
├── parent/
│   └── ParentDashboard.jsx
├── counselling/
│   └── CounsellingPage.jsx
├── career/
│   ├── CareerExplorer.jsx
│   └── CareerPathway.jsx
└── admin/
    └── AdminDashboard.jsx
```

### D. Routing

Configure React Router.

Implement:

- Public routes.
- Authenticated routes.
- Role-specific routes.
- Not-found page.

### E. Visual Foundation

Apply:

- Global typography.
- Responsive spacing.
- Theme tokens.
- Buttons.
- Cards.
- Form styling.
- Navigation styling.

Follow the design system defined in `DESIGN.md` once it is created.

## 5.3 Deliverables

- Responsive landing page.
- Student dashboard UI.
- Parent dashboard UI.
- Chat interface UI.
- Career explorer UI.
- Admin dashboard layout.
- Navigation between pages.

## 5.4 Completion Criteria

- [ ] All main pages render.
- [ ] React Router works.
- [ ] Components are reusable.
- [ ] Mobile responsiveness is implemented.
- [ ] Navigation works correctly.
- [ ] Loading and empty states exist.
- [ ] No major layout overflow occurs.

---

# 6. Phase 4 – Authentication and User Profile

**Priority:** P0  
**Estimated Duration:** 2–3 Hours

## 6.1 Objective

Implement user authentication and profile management for students and parents.

## 6.2 Tasks

### A. Authentication Backend

Implement:

```text
POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/logout
GET  /api/v1/auth/me
```

Create:

```text
auth.controller.js
auth.service.js
auth.routes.js
auth.middleware.js
auth.validator.js
```

Implement:

- Account registration.
- Password hashing.
- Login verification.
- JWT authentication.
- HttpOnly cookie handling.
- Role-based middleware.

### B. Frontend Authentication

Create:

```text
context/AuthContext.jsx
services/authService.js
```

Implement:

- Login form.
- Registration form.
- Current-user retrieval.
- Logout.
- Authentication loading state.
- Protected routes.

### C. Student Profile

Implement:

```text
GET /api/v1/users/me/profile
PUT /api/v1/users/me/profile
```

Collect:

- Educational qualification.
- State and district.
- Interests.
- Career goals.
- Preferred language.
- Optional income bracket.

### D. Onboarding

Build a simple onboarding form.

Avoid asking for unnecessary personal information.

## 6.3 Deliverables

- Functional registration.
- Functional login and logout.
- Protected routes.
- User profile creation.
- Profile editing.
- Role-aware dashboard access.

## 6.4 Completion Criteria

- [ ] Student can register.
- [ ] Parent can register.
- [ ] User can log in.
- [ ] User can log out.
- [ ] User session can be retrieved.
- [ ] Profile can be created.
- [ ] Profile can be updated.
- [ ] Unauthenticated users cannot access protected APIs.
- [ ] Student accounts cannot access admin APIs.

---

# 7. Phase 5 – AI Counselling Integration

**Priority:** P0  
**Estimated Duration:** 4–6 Hours

## 7.1 Objective

Implement the primary AI counselling feature using Gemini API.

This is the most important phase of the entire project.

## 7.2 Tasks

### A. Gemini Configuration

Create:

```text
config/gemini.js
services/gemini.service.js
```

Configure the Gemini SDK using the backend environment variable.

Never expose the API key through Vite environment variables or frontend code.

### B. Counselling Prompt System

Create:

```text
prompts/
├── system.prompt.js
├── student.prompt.js
└── parent.prompt.js
```

Define:

- AI identity.
- Counselling objectives.
- Language instructions.
- Evidence requirements.
- Parent Convince Mode rules.
- Safety boundaries.
- Response format.

### C. Conversation Backend

Implement:

```text
POST /api/v1/chat/conversations
GET  /api/v1/chat/conversations
POST /api/v1/chat/:conversationId/messages
GET  /api/v1/chat/:conversationId/messages
```

Create:

```text
chat.controller.js
chat.service.js
chat.routes.js
chat.validator.js
```

### D. Career Data Retrieval

Create:

```text
services/careerData.service.js
```

Implement retrieval of:

- Relevant courses.
- Related job roles.
- Qualification information.
- Verified placement information.
- Verified earnings information.
- Relevant data sources.

Filter employment claims using verification status and source availability.

### E. AI Integration

Implement the counselling flow:

1. Receive user message.
2. Authenticate the user.
3. Check conversation access.
4. Retrieve relevant database information.
5. Retrieve recent chat context.
6. Create the Gemini prompt.
7. Call Gemini API.
8. Validate structured output.
9. Save the assistant response.
10. Return the response to the frontend.

### F. Parent Convince Mode

Implement specialised responses for:

- Income potential.
- Job security.
- Social recognition.
- Higher education.
- Career growth.
- Workplace safety.

### G. Frontend Chat Integration

Create:

```text
components/chat/
├── ChatWindow.jsx
├── ChatMessage.jsx
├── ChatInput.jsx
└── SuggestedQuestions.jsx
```

Implement:

- New conversation.
- Send message.
- Display user message.
- Display AI response.
- Conversation history.
- Loading indicators.
- Error messages.
- Suggested questions.

## 7.3 Deliverables

- Working Gemini integration.
- Functional AI counselling chatbot.
- Parent Convince Mode.
- Database-grounded responses.
- Conversation history.
- Multilingual text responses.
- Evidence display.

## 7.4 Completion Criteria

- [ ] User can start a conversation.
- [ ] User can send messages.
- [ ] AI generates relevant replies.
- [ ] AI respects the selected language.
- [ ] Parent concerns are addressed respectfully.
- [ ] Database information is retrieved before factual employment claims.
- [ ] Missing verified data is handled honestly.
- [ ] Messages are stored in MongoDB.
- [ ] Conversation history loads correctly.
- [ ] Gemini API failures are handled safely.
- [ ] Unauthorised users cannot access another user's conversation.

---

# 8. Phase 6 – Career Recommendation and Course Explorer

**Priority:** P0  
**Estimated Duration:** 3–4 Hours

## 8.1 Objective

Build the career discovery system and personalised vocational course recommendation feature.

## 8.2 Tasks

### A. Course APIs

Implement:

```text
GET    /api/v1/courses
GET    /api/v1/courses/:courseId
GET    /api/v1/providers
GET    /api/v1/offerings
GET    /api/v1/outcomes
GET    /api/v1/pathways/:courseId
```

### B. Course Explorer

Display:

- Course name.
- Sector.
- Trade.
- NSQF level.
- Duration, when verified.
- Eligibility.
- Skills covered.
- Relevant job roles.
- Available training providers.
- Published outcome information.

### C. Recommendation Engine

Create:

```text
services/recommendation.service.js
```

Implement the initial weighted scoring algorithm:

| Factor | Weight |
|---|---:|
| Interest Match | 35% |
| Educational Eligibility | 25% |
| Local Opportunities | 20% |
| Career Goal Match | 20% |

Eligibility is a hard constraint.

The recommendation engine must not label a course eligible without adequate qualification information.

### D. Course Recommendations

Implement:

```text
POST /api/v1/recommendations
```

Return:

- Recommended course.
- Match score.
- Eligibility status.
- Reasons for recommendation.
- Relevant career information.

### E. Career Outcome Display

Display verified career outcome records with:

- Source.
- Reporting period.
- Geographic location.
- Salary statistic type.
- Placement methodology.
- Verification status.

### F. Career Pathway Explorer

Create a visual progression interface showing relevant qualification and career routes.

## 8.3 Deliverables

- Functional course explorer.
- Personalised course recommendations.
- Eligibility-aware recommendations.
- Training provider discovery.
- Career pathway display.
- Evidence-backed outcome cards.

## 8.4 Completion Criteria

- [ ] Courses can be retrieved.
- [ ] Course filters work.
- [ ] Training providers can be explored.
- [ ] Recommendations use the student profile.
- [ ] Ineligible courses are not presented as eligible.
- [ ] Matching reasons are displayed.
- [ ] Outcome records show their sources.
- [ ] Missing outcome data is clearly labelled.

---

# 9. Phase 7 – Admin Dashboard and Analytics

**Priority:** P1  
**Estimated Duration:** 2–4 Hours

## 9.1 Objective

Develop the administrator dashboard to monitor platform usage and identify family concerns.

## 9.2 Tasks

### A. Admin APIs

Implement:

```text
GET /api/v1/admin/analytics/summary
GET /api/v1/admin/analytics/concerns
GET /api/v1/admin/analytics/locations
GET /api/v1/admin/analytics/sentiment
GET /api/v1/admin/analytics/course-interest
```

### B. Dashboard Components

Create:

```text
components/admin/
├── StatsCard.jsx
├── ConcernChart.jsx
├── SentimentChart.jsx
├── CourseInterestChart.jsx
├── LocationChart.jsx
└── EngagementChart.jsx
```

Use Recharts.

### C. Dashboard Metrics

Display:

- Total users.
- Student participation.
- Parent participation.
- Counselling sessions.
- Common parental concerns.
- Course interests.
- Counsellor requests.
- Confidence changes.

### D. Sentiment and Confidence

Implement structured concern classification and five-point confidence comparisons.

Keep self-reported confidence scores separate from AI-inferred sentiment.

### E. Admin Access

Ensure only authorised administrators can access dashboard APIs.

Display only the aggregated information required for scheme administration.

## 9.3 Deliverables

- Functional admin dashboard.
- Analytics API integration.
- Charts and statistics.
- Concern distribution.
- Confidence comparison.
- Location filtering.

## 9.4 Completion Criteria

- [ ] Admin authentication works.
- [ ] Analytics endpoints work.
- [ ] Dashboard displays live database aggregates.
- [ ] Charts render correctly.
- [ ] Filters work where implemented.
- [ ] Confidence statistics use complete responses.
- [ ] Private conversations are not exposed unnecessarily.
- [ ] Sample data is labelled as sample data.

---

# 10. Phase 8 – Human Counsellor and Feedback Module

**Priority:** P1  
**Estimated Duration:** 2–3 Hours

## 10.1 Objective

Provide an escalation path for families who need human counselling and collect feedback on AI counselling sessions.

## 10.2 Tasks

### A. Counsellor Request Form

Collect:

- Concern category.
- Description.
- Preferred contact method.
- Required contact details.
- Consent to contact.

### B. Counsellor APIs

Implement:

```text
POST  /api/v1/counsellors/requests
GET   /api/v1/counsellors/requests/my
GET   /api/v1/counsellors/requests/assigned
PATCH /api/v1/counsellors/requests/:requestId/assign
PATCH /api/v1/counsellors/requests/:requestId/status
```

### C. Counsellor Dashboard

Display:

- Assigned requests.
- Concern category.
- Request description.
- Request status.
- Relevant conversation context where authorised.

### D. Feedback Module

Implement:

```text
POST  /api/v1/feedback
PATCH /api/v1/feedback/:feedbackId
```

Collect:

- Confidence before counselling.
- Confidence after counselling.
- Concern categories.
- Usefulness rating.
- Optional comments.

### E. Admin Request Monitoring

Display pending and assigned counselling requests to authorised administrators.

## 10.3 Deliverables

- Working counselling request form.
- Counsellor request storage.
- Request status management.
- Pre-counselling feedback.
- Post-counselling feedback.
- Admin monitoring.

## 10.4 Completion Criteria

- [ ] User can submit a human counselling request.
- [ ] Contact consent is recorded.
- [ ] Request is stored in MongoDB.
- [ ] Assigned counsellors can view their requests.
- [ ] Counsellor can update request status.
- [ ] Users can submit feedback.
- [ ] Before-and-after confidence can be calculated.
- [ ] Unauthorised users cannot access request details.

---

# 11. Phase 9 – Multilingual Accessibility and Enhancements

**Priority:** P1  
**Estimated Duration:** 2–4 Hours

## 11.1 Objective

Improve multilingual accessibility and implement optional user-experience enhancements.

The basic multilingual chatbot should already work from Phase 5. This phase improves the overall language experience and adds optional voice support.

## 11.2 Tasks

### A. Interface Translation

Create:

```text
locales/
├── en/
│   └── common.json
├── bn/
│   └── common.json
└── hi/
    └── common.json
```

Translate:

- Navigation.
- Buttons.
- Form labels.
- Error messages.
- Dashboard labels.
- Course categories.
- Accessibility instructions.

### B. Language Context

Implement:

```text
context/LanguageContext.jsx
```

Maintain:

- Selected language.
- Language switching.
- User language preference.
- Language persistence.

### C. Regional Language Testing

Test:

- Bengali.
- Hindi.
- English.

Check script rendering, spacing and readability.

### D. Optional Voice Input

Integrate a suitable speech service if available.

Potential integration:

- BHASHINI.
- Browser speech capabilities where supported.

### E. Optional Text-to-Speech

Allow users to listen to counselling responses.

### F. Accessibility Improvements

- Increase button sizes.
- Improve contrast.
- Add readable error messages.
- Add visible form labels.
- Test mobile layouts.
- Provide text alternatives for speech interactions.

## 11.3 Deliverables

- Functional interface language switching.
- Bengali, Hindi and English UI.
- Improved regional-language chatbot.
- Improved accessibility.
- Optional voice input and output.

## 11.4 Completion Criteria

- [ ] Language switching works.
- [ ] Interface labels change correctly.
- [ ] Chatbot responds in the selected language.
- [ ] Regional scripts render correctly.
- [ ] Mobile usability is checked.
- [ ] Voice features do not break text counselling when unavailable.

---

# 12. Phase 10 – Testing, Deployment and Presentation

**Priority:** P0  
**Estimated Duration:** 3–5 Hours

## 12.1 Objective

Test the integrated application, fix critical issues and deploy a working demonstration.

## 12.2 Frontend Testing

Test:

- Landing page.
- Registration.
- Login.
- Onboarding.
- Student dashboard.
- Parent dashboard.
- Chat interface.
- Career explorer.
- Admin dashboard.
- Language selector.
- Responsive layouts.

## 12.3 Backend Testing

Test:

- Authentication.
- Role-based permissions.
- Profile APIs.
- Course APIs.
- Outcome APIs.
- Chat APIs.
- Recommendation APIs.
- Counsellor APIs.
- Feedback APIs.
- Analytics APIs.

## 12.4 AI Testing

Use representative questions in all three initial languages.

### Test Case 1: Bengali

Question:

"আইটিআই করলে কী ধরনের চাকরি পাওয়া যায়?"

Expected:

- Bengali response.
- Relevant job roles.
- Verified evidence where available.
- No fabricated salary claims.

### Test Case 2: Hindi

Question:

"क्या आईटीआई करने के बाद नौकरी मिल सकती है?"

Expected:

- Hindi response.
- Realistic career explanation.
- No guaranteed employment.

### Test Case 3: English

Question:

"Which vocational course is suitable for a student interested in computers?"

Expected:

- Profile-aware recommendations.
- Eligibility checks.
- Course matching explanation.

### Test Case 4: Missing Data

Question:

"What is the average placement salary in my district?"

Expected:

- Clearly state whether verified local information is available.
- Avoid inventing a figure.

### Test Case 5: Parent Concerns

Question:

"Vocational education has no social respect. Why should my child choose it?"

Expected:

- Respectful response.
- Balanced explanation.
- Credible information where available.
- No pressure or unsupported comparison.

### Test Case 6: AI Failure

Simulate an unavailable Gemini API.

Expected:

- Friendly failure message.
- No fabricated answer.
- Retry option.
- Human counselling option.

## 12.5 Security Testing

Check:

- No secret credentials in frontend bundles.
- No plain-text passwords.
- Authentication works.
- Protected APIs reject invalid users.
- Role restrictions work.
- Private conversation access is restricted.
- Admin APIs are protected.
- Rate limiting works.

## 12.6 Deployment

### Frontend

Deploy `client` using Vercel.

### Backend

Deploy `server` using Render.

### Database

Connect MongoDB Atlas to the production backend.

### Production Checks

- Set production environment variables.
- Configure CORS.
- Configure secure cookies.
- Configure CSRF protection.
- Confirm frontend/backend communication.
- Test the AI provider.
- Verify database reads and writes.
- Check the deployed application on mobile.

## 12.7 Presentation Preparation

Prepare:

- Project introduction.
- Problem explanation.
- Solution overview.
- Technical architecture.
- Live demonstration.
- Expected social impact.
- Future scope.

## 12.8 Deliverables

- Deployed application.
- Working core modules.
- Tested API integration.
- Working database.
- AI counselling demonstration.
- Architecture explanation.
- Presentation material.

## 12.9 Completion Criteria

- [ ] Frontend deployment succeeds.
- [ ] Backend deployment succeeds.
- [ ] MongoDB Atlas connection works.
- [ ] Gemini integration works.
- [ ] Main user journey works end-to-end.
- [ ] English, Bengali and Hindi are tested.
- [ ] No known critical security issue remains.
- [ ] Demonstration data is correctly labelled.
- [ ] Demo presentation is prepared.

---

# 13. Dependency and Execution Order

Some phases can run simultaneously, while others depend on earlier work.

## 13.1 Dependency Diagram

```mermaid
flowchart TD
    A["Phase 1: Project Setup"]
    B["Phase 2: Database and Backend Foundation"]
    C["Phase 3: Frontend Foundation"]
    D["Phase 4: Authentication and Profile"]
    E["Phase 5: AI Counselling"]
    F["Phase 6: Recommendations and Courses"]
    G["Phase 7: Admin Analytics"]
    H["Phase 8: Human Counselling and Feedback"]
    I["Phase 9: Multilingual Enhancements"]
    J["Phase 10: Testing and Deployment"]

    A --> B
    A --> C
    B --> D
    C --> D
    D --> E
    B --> E
    B --> F
    C --> F
    E --> F
    B --> G
    E --> G
    D --> H
    C --> H
    D --> I
    C --> I
    E --> I
    F --> J
    G --> J
    H --> J
    I --> J
```

## 13.2 Parallel Development

The following work can happen in parallel after Phase 1.

| Frontend Developer | Backend Developer | AI/Data Developer |
|---|---|---|
| Landing page | Database connection | Course dataset |
| Dashboard layout | Mongoose models | AI system prompt |
| Chat interface | Authentication APIs | Career data retrieval |
| Onboarding UI | Profile APIs | AI response tests |
| Course explorer UI | Course APIs | Recommendation logic |
| Analytics UI | Analytics APIs | Concern classification |

Integration should happen regularly rather than only at the end.

---

# 14. Time-Based Hackathon Execution

The project supports two execution plans.

## 14.1 Recommended 24-Hour Plan

For a strict 24-hour hackathon, the team should build only the essential end-to-end experience.

| Time | Focus | Deliverable |
|---|---|---|
| 0–2 hours | Project setup | Running frontend and backend |
| 2–5 hours | Backend and database | MongoDB and core models |
| 3–7 hours | Frontend foundation | Landing, dashboard and chat UI |
| 7–10 hours | Authentication and profiles | Basic user flow |
| 10–15 hours | AI integration | Working multilingual chatbot |
| 15–18 hours | Courses and recommendations | Working career exploration |
| 18–21 hours | Admin and escalation | Basic dashboard and request form |
| 21–24 hours | Testing and deployment | Demonstrable MVP |

Some development periods overlap because team members work in parallel.

### 24-Hour Minimum Feature Scope

Must be completed:

- Landing page.
- Student and parent access.
- Basic onboarding.
- AI counselling.
- Parent Convince Mode.
- Bengali, Hindi and English text interaction.
- Small course dataset.
- Database-backed career information.
- Basic course recommendations.
- Simple admin dashboard.
- Deployment.

Can be simplified:

- Voice integration.
- Advanced analytics.
- Extensive provider management.
- Complex counsellor assignment.
- Advanced sentiment analysis.

## 14.2 Recommended 48-Hour Plan

| Time | Focus | Deliverable |
|---|---|---|
| 0–3 hours | Setup and environment | Project foundation |
| 3–7 hours | Database and backend | Models and API foundation |
| 4–10 hours | Frontend development | Main UI |
| 10–14 hours | Authentication | User and profile modules |
| 14–21 hours | AI integration | Counselling engine |
| 21–26 hours | Course explorer | Recommendations and outcomes |
| 26–31 hours | Admin dashboard | Analytics |
| 31–35 hours | Human escalation | Counsellor and feedback |
| 35–39 hours | Accessibility | Language refinements and optional voice |
| 39–44 hours | Testing and deployment | Stable hosted application |
| 44–48 hours | Presentation | Demo and pitch |

The 48-hour schedule includes integration time and a presentation buffer.

---

# 15. Team Responsibilities

For a team of five members:

| Member | Role | Responsibilities |
|---|---|---|
| Member 1 | Frontend Developer | React UI, routing and responsive design |
| Member 2 | Backend Developer | Express APIs, authentication and database |
| Member 3 | AI Developer | Gemini integration, prompts and RAG |
| Member 4 | Data and Analytics Developer | Course information, outcomes and analytics |
| Member 5 | Integration and QA | Frontend/backend integration, testing and deployment |

For a four-member team, the integration and QA responsibilities can be shared.

For a three-member team:

- Member 1: Frontend and UI.
- Member 2: Backend and database.
- Member 3: AI, data, testing and integration.

Each team should maintain a shared Git repository and use the documents in this project as the source of truth.

---

# 16. Milestones

The project will use the following milestones.

## Milestone 1 – Foundation Ready

Expected result:

- Frontend running.
- Backend running.
- Database connected.
- Initial UI visible.

## Milestone 2 – User Management Ready

Expected result:

- Registration.
- Login.
- Profile creation.
- Protected user dashboards.

## Milestone 3 – AI Counselling Ready

Expected result:

- Gemini integration.
- Conversation management.
- Parent Convince Mode.
- Multilingual responses.

## Milestone 4 – Career Intelligence Ready

Expected result:

- Course explorer.
- Course recommendations.
- Verified outcome retrieval.
- Career pathway interface.

## Milestone 5 – Administration Ready

Expected result:

- Concern analytics.
- Engagement statistics.
- Feedback.
- Human counsellor requests.

## Milestone 6 – MVP Ready

Expected result:

- Complete core user journey.
- Integrated application.
- Deployed platform.
- Demonstration ready.

---

# 17. Definition of Done

A feature is considered complete only when:

1. Required functionality is implemented.
2. Code follows `RULES.md`.
3. Backend validation is implemented where applicable.
4. Authentication and permissions are implemented where applicable.
5. Database operations work correctly.
6. Loading and error states are handled.
7. Frontend and backend are integrated.
8. Main use cases are tested.
9. No known critical issue remains.
10. Relevant documentation is updated.

A UI screen with mock data alone must not be considered a completed functional feature.

---

# 18. Development Tracking

The team should maintain development progress using the following status values:

| Status | Meaning |
|---|---|
| Not Started | Work has not begun |
| In Progress | Work is ongoing |
| Blocked | Work cannot continue due to a dependency |
| Testing | Implementation is ready for testing |
| Completed | Completion criteria are satisfied |

For each phase, record:

- Assigned developer.
- Start date and time.
- Completion date and time.
- Current status.
- Blockers.
- Files created or changed.
- Tests performed.

The actual completion status must be maintained in `MEMORY.md`.

---

# 19. Scope Control Rules

Because this is a time-limited hackathon:

1. Complete P0 features before optional enhancements.
2. Do not add unnecessary AI features.
3. Do not spend excessive time on animations.
4. Avoid complex microservice architectures.
5. Prefer a small verified dataset over a large fabricated dataset.
6. Prioritise the end-to-end counselling experience.
7. Keep voice features optional until text counselling works.
8. Preserve time for integration and deployment.
9. Avoid starting major new modules during final testing.
10. Every new feature must support the main problem statement.

If development time becomes limited, reduce optional scope rather than compromising data reliability or security.

---

# 20. Final Development Roadmap Summary

SkillSaathi AI will be developed through ten incremental phases, beginning with project setup and ending with testing, deployment and presentation.

The implementation prioritises the central family counselling experience, followed by career recommendations, verified vocational data, administrative analytics, human escalation and accessibility improvements.

The 24-hour plan focuses on demonstrating the complete core concept with simplified supporting modules.

The 48-hour plan allows additional time for improved analytics, counsellor workflows, accessibility, testing and presentation.

**Development Philosophy:**

"Complete the core experience first. Integrate continuously. Test with real scenarios. Deliver a working product."

---

**Document:** `PHASES.md`  
**Version:** 1.0  
**Project:** SkillSaathi AI  
**Next Document:** `DESIGN.md`