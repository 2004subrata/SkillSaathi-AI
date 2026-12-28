# SkillSaathi AI
## System Architecture Document

**File:** `ARCHITECTURE.md`  
**Project:** SkillSaathi AI  
**Version:** 1.0  
**Status:** Initial Architecture Specification  
**Architecture Style:** Client-Server Architecture with Modular Backend  
**Frontend:** React + Vite  
**Backend:** Node.js + Express.js  
**Database:** MongoDB Atlas  
**AI Provider:** Google Gemini API  
**Deployment:** Vercel + Render

---

# 1. Introduction

## 1.1 Purpose

This document defines the technical architecture and system design of SkillSaathi AI.

It explains how the frontend, backend, database, AI services, and external integrations work together.

It also defines:

- Application architecture.
- Major system components.
- Communication flow.
- Frontend architecture.
- Backend architecture.
- Database interaction.
- AI integration architecture.
- Project folder structure.
- Deployment architecture.
- Security boundaries.
- Error-handling strategy.

This document will act as the technical blueprint during development.

## 1.2 Architecture Goals

The architecture should:

1. Be simple enough to implement within 24–48 hours.
2. Support multiple Indian languages.
3. Provide a secure communication layer between frontend and backend.
4. Keep Gemini API credentials private.
5. Support structured vocational education data.
6. Provide reliable AI responses using database-backed information.
7. Separate business logic from API routes and controllers.
8. Support student, parent, counsellor, and administrator roles.
9. Allow future expansion without requiring a complete rewrite.
10. Support independent frontend and backend deployment.

---

# 2. High-Level System Architecture

SkillSaathi AI follows a client-server architecture.

The application contains five primary layers:

1. Presentation Layer.
2. Application/API Layer.
3. Business Logic Layer.
4. AI Integration Layer.
5. Data Storage Layer.

## 2.1 Architecture Overview

```mermaid
flowchart TB
    U["Users"]
    subgraph CLIENT["Presentation Layer"]
        FE["React + Vite"]
        ROUTER["React Router"]
        CONTEXT["React Context"]
        UI["Tailwind CSS + Components"]
    end

    subgraph SERVER["Application Layer"]
        API["Node.js + Express API"]
        AUTH["Authentication & RBAC"]
        VALID["Zod Validation"]
        SERVICES["Business Services"]
        CONTROLLERS["Controllers"]
    end

    subgraph AI["AI Layer"]
        GEMINI["Gemini API"]
        PROMPTS["Counselling Prompts"]
        RETRIEVAL["Career Data Retrieval"]
        LANG["Language Handling"]
    end

    subgraph DATABASE["Data Layer"]
        MONGO[("MongoDB Atlas")]
        USERS["Users & Profiles"]
        COURSES["Courses & Outcomes"]
        CHAT["Conversations & Messages"]
        ANALYTICS["Feedback & Analytics"]
    end

    subgraph EXTERNAL["External Services"]
        SPEECH["Optional Speech Services"]
        SOURCES["Career Data Sources"]
    end

    U --> FE
    FE --> ROUTER
    ROUTER --> CONTEXT
    CONTEXT --> UI
    FE <-->|HTTPS REST API| API
    API --> AUTH
    API --> VALID
    API --> CONTROLLERS
    CONTROLLERS --> SERVICES
    SERVICES --> RETRIEVAL
    SERVICES --> PROMPTS
    SERVICES <--> GEMINI
    SERVICES --> LANG
    SERVICES <--> MONGO
    MONGO --> USERS
    MONGO --> COURSES
    MONGO --> CHAT
    MONGO --> ANALYTICS
    SPEECH -. Optional .-> FE
    SOURCES -. Data ingestion .-> MONGO
```

## 2.2 Layer Responsibilities

### Presentation Layer

Technology: React, Vite, Tailwind CSS, React Router and React Context.

Responsibilities:

- Display the user interface.
- Handle navigation.
- Collect user inputs.
- Display counselling conversations.
- Show course recommendations.
- Display career information.
- Show admin analytics.
- Communicate with backend APIs.
- Handle loading and error states.

The frontend must never communicate directly with Gemini or access MongoDB.

### Application/API Layer

Technology: Node.js and Express.js.

Responsibilities:

- Receive frontend API requests.
- Validate request data.
- Authenticate users.
- Check user permissions.
- Call business services.
- Return structured responses.
- Handle errors.

### Business Logic Layer

Responsibilities:

- User and profile management.
- Course recommendation.
- Career information retrieval.
- Conversation management.
- Parental concern classification.
- Counsellor request management.
- Feedback management.
- Analytics calculation.

### AI Integration Layer

Technology: Google Gemini API.

Responsibilities:

- Understand natural-language questions.
- Generate multilingual counselling responses.
- Explain vocational education.
- Address parental concerns.
- Generate structured career explanations.
- Use retrieved career information as factual context.

The AI layer must not independently invent employment outcomes or qualification eligibility.

### Data Storage Layer

Technology: MongoDB Atlas.

Responsibilities:

- Store users and profiles.
- Store courses and qualifications.
- Store verified career outcome records.
- Store conversations and messages.
- Store counsellor requests.
- Store feedback and analytics-related records.
- Store data source information.

---

# 3. Technology Stack

The following technology stack is fixed for the initial implementation.

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React.js | User interface |
| Build Tool | Vite | Frontend development and build |
| Styling | Tailwind CSS | Responsive styling |
| UI Components | shadcn/ui | Accessible and reusable UI components |
| Routing | React Router | Client-side navigation |
| State Management | React Context | Shared application state |
| Backend Runtime | Node.js | Server-side JavaScript |
| Backend Framework | Express.js | REST API |
| Database | MongoDB Atlas | Persistent data storage |
| Database ODM | Mongoose | MongoDB models and operations |
| AI | Gemini API | Multilingual counselling |
| Validation | Zod | Request and response validation |
| Charts | Recharts | Admin analytics |
| Icons | Lucide React | Interface icons |
| HTTP Client | Axios | Frontend API communication |
| Deployment | Vercel | Frontend hosting |
| Backend Hosting | Render | API hosting |

Additional backend utilities:

- `cors` for controlled cross-origin communication.
- `dotenv` for environment variables.
- `bcrypt` or `bcryptjs` for password hashing.
- `jsonwebtoken` for authentication tokens if JWT authentication is used.
- `helmet` for HTTP security headers.
- `express-rate-limit` for request rate limiting.
- `zod` for input validation.

---

# 4. User Roles and Access Architecture

The platform supports four primary user roles.

| Role | Access |
|---|---|
| Student | Profile, AI counselling, recommendations and career exploration |
| Parent | Family counselling, career information and feedback |
| Counsellor | Assigned counselling requests |
| Admin | User management, course management and analytics |

## 4.1 Role-Based Access Control

Every authenticated user has a role.

The backend verifies this role before allowing access to protected resources.

Example:

```js
{
  userId: "user_001",
  role: "student"
}
```

Protected resources:

| Resource | Student | Parent | Counsellor | Admin |
|---|---|---|---|---|
| Own profile | Yes | Yes | Yes | Limited |
| AI counselling | Yes | Yes | Optional | Optional |
| Course exploration | Yes | Yes | Yes | Yes |
| Counselling requests | Own requests | Own requests | Assigned requests | All requests |
| Course management | No | No | No | Yes |
| Admin analytics | No | No | No | Yes |

The backend is the authority for permissions. Hiding a button in the frontend does not count as access control.

---

# 5. Application Flow

## 5.1 General User Flow

```mermaid
flowchart TD
    A["Open SkillSaathi AI"] --> B["Choose Language"]
    B --> C["Select User Type"]
    C --> D{"Authentication"}
    D -->|New User| E["Register / Complete Onboarding"]
    D -->|Existing User| F["Login"]
    E --> G["Load User Dashboard"]
    F --> G
    G --> H{"Choose Feature"}
    H --> I["AI Career Counselling"]
    H --> J["Career Explorer"]
    H --> K["Recommendations"]
    H --> L["Career Pathways"]
    H --> M["Request Human Counselling"]
    I --> N["Save Conversation"]
    J --> O["Retrieve Course Data"]
    K --> O
    L --> O
    M --> P["Create Counsellor Request"]
```

## 5.2 Student Onboarding Flow

1. Student opens the application.
2. Selects their preferred language.
3. Selects student mode.
4. Completes the basic profile.
5. Backend validates the submitted information.
6. User profile is saved in MongoDB.
7. Student dashboard is displayed.
8. AI counselling and course recommendations become available.

## 5.3 Parent Counselling Flow

1. Parent opens the application.
2. Selects parent or family mode.
3. Chooses their preferred language.
4. Enters a concern or asks a question.
5. Backend receives the counselling request.
6. Career information is retrieved from MongoDB.
7. Retrieved information is provided to Gemini as context.
8. Gemini generates a conversational response.
9. Backend processes and returns the response.
10. Conversation and relevant analytics information are saved.

## 5.4 Admin Flow

1. Administrator logs in.
2. Backend verifies administrator permissions.
3. Admin dashboard loads.
4. Backend aggregates relevant database records.
5. Dashboard displays engagement and concern statistics.
6. Administrator can manage course information and counselling requests.

---

# 6. AI Counselling Architecture

The AI counselling system is the central intelligence component of SkillSaathi AI.

It uses a database-grounded generation workflow.

## 6.1 AI Request Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as React Frontend
    participant A as Express API
    participant C as Chat Service
    participant D as MongoDB
    participant G as Gemini API

    U->>F: Ask career question
    F->>A: POST /api/v1/chat
    A->>A: Authenticate and validate
    A->>C: Process counselling request
    C->>D: Load conversation context
    C->>D: Retrieve relevant career information
    D-->>C: Return relevant records
    C->>G: Send prompt and retrieved context
    G-->>C: Generate response
    C->>C: Validate response and evidence
    C->>D: Save user and assistant messages
    C-->>A: Return counselling result
    A-->>F: JSON response
    F-->>U: Display AI response
```

## 6.2 AI Processing Responsibilities

The backend AI service must perform the following operations:

1. Receive the question.
2. Determine the selected counselling mode.
3. Identify the selected language.
4. Retrieve the recent conversation history.
5. Identify the relevant course or trade, when possible.
6. Retrieve related career information.
7. Retrieve only appropriately verified outcome records for employment claims.
8. Construct the system prompt and context.
9. Call Gemini API.
10. Validate the generated response.
11. Save the conversation messages.
12. Return a structured response.

## 6.3 Retrieval-Augmented Generation (RAG)

For the hackathon MVP, use a lightweight retrieval approach based on MongoDB queries.

No dedicated vector database is required initially.

Retrieval may use:

- Course name.
- Trade.
- Sector.
- Job role.
- Qualification level.
- Location.
- Keywords.
- Reporting period.
- Verification status.

Example:

A parent asks:

"What are the opportunities after an electrician course in West Bengal?"

The backend:

1. Identifies the electrician trade.
2. Queries relevant course records.
3. Searches for matching job roles.
4. Retrieves applicable career outcome records.
5. Checks source and verification details.
6. Sends the information to Gemini.
7. Receives a natural-language answer.
8. Returns the available evidence with the response.

If verified earnings or placement information is unavailable, the backend must not ask Gemini to invent it.

## 6.4 Parent Convince Mode

Parent Convince Mode uses the same AI service with a specialised counselling configuration.

The service receives:

- Selected language.
- Conversation mode.
- Parent's concern.
- Student profile, when consented and relevant.
- Retrieved career information.
- Recent conversation history.

The AI should respond respectfully and address the actual concern.

It must not pressure parents, guarantee employment, or present unsupported comparisons between vocational education and academic degrees.

## 6.5 AI Response Structure

The backend should request a structured response from Gemini.

Example:

```json
{
  "reply": "A vocational electrician qualification can lead to several technical career pathways.",
  "language": "en",
  "concernCategory": "job_security",
  "suggestedCourses": [],
  "evidence": [],
  "needsHuman": false
}
```

The backend should validate the response before sending it to the frontend.

---

# 7. Frontend Architecture

## 7.1 Frontend Design Principles

The frontend will use a feature-oriented component architecture.

Responsibilities should be separated into:

- Pages.
- Reusable components.
- Feature modules.
- Context providers.
- API services.
- Custom hooks.
- Utility functions.

The frontend should not contain database queries, Gemini credentials, or sensitive business logic.

### UI Component Architecture

The frontend will use shadcn/ui for reusable and accessible UI components.

shadcn/ui components will be built on Radix UI primitives and styled
using Tailwind CSS.

Component organisation:

- `components/ui/` – shadcn/ui components such as Button, Card,
  Dialog, Input, Select, Tabs and Dropdown Menu.
- `components/common/` – Application-specific reusable components.
- `components/layout/` – Navbar, Sidebar, Footer and Dashboard Layout.
- `components/chat/` – Chat-related interface components.

Components will follow the SkillSaathi AI design system to maintain
consistent styling, accessibility and responsive behaviour.

## 7.2 Frontend Routes

| Route | Page | Access |
|---|---|---|
| `/` | Landing Page | Public |
| `/login` | Login | Public |
| `/register` | Registration | Public |
| `/onboarding` | Profile Onboarding | Authenticated |
| `/student/dashboard` | Student Dashboard | Student |
| `/parent/dashboard` | Parent Dashboard | Parent |
| `/counselling` | AI Counselling | Student / Parent |
| `/career-explorer` | Career Explorer | Authenticated |
| `/recommendations` | Course Recommendations | Student |
| `/career-pathways/:id` | Career Pathway Details | Authenticated |
| `/counselling/request` | Human Counsellor Request | Student / Parent |
| `/counsellor/dashboard` | Counsellor Dashboard | Counsellor |
| `/admin/dashboard` | Admin Dashboard | Admin |
| `/admin/courses` | Course Management | Admin |
| `/admin/outcomes` | Outcome Management | Admin |

## 7.3 Frontend State Management

React Context will manage shared application state.

Recommended contexts:

### AuthContext

Stores:

- Authenticated user.
- User role.
- Authentication status.
- Login and logout operations.

### LanguageContext

Stores:

- Selected language.
- Language preference.
- Language selection actions.

### ChatContext

Stores:

- Current conversation.
- Conversation history.
- Chat loading state.
- Selected counselling mode.

Local component state should be used for temporary interface states such as open menus, form inputs, and modal visibility.

Avoid putting every application value into Context.

---

# 8. Backend Architecture

## 8.1 Backend Design Pattern

The backend will use a modular layered architecture:

**Routes → Middleware → Controllers → Services → Models → MongoDB**

### Routes

Define API endpoints and connect them to controllers.

### Middleware

Handle:

- Authentication.
- Role-based authorisation.
- Request validation.
- Rate limiting.
- Centralised error handling.

### Controllers

Receive requests, call services, and return HTTP responses.

Controllers should not contain complex business logic.

### Services

Contain business rules and application operations.

Examples:

- AI counselling service.
- Recommendation service.
- Course service.
- Analytics service.
- Authentication service.

### Models

Define MongoDB schemas using Mongoose.

### Database

MongoDB Atlas stores persistent application information.

## 8.2 Backend Request Flow

```mermaid
flowchart TD
    A["Frontend API Request"] --> B["Express Router"]
    B --> C["Authentication Middleware"]
    C --> D["Role Authorization"]
    D --> E["Zod Validation"]
    E --> F["Controller"]
    F --> G["Business Service"]
    G --> H["Mongoose Model"]
    H --> I[("MongoDB Atlas")]
    I --> H
    H --> G
    G --> F
    F --> J["JSON Response"]
    J --> A

    C -. Invalid token .-> K["401 Unauthorized"]
    D -. Permission denied .-> L["403 Forbidden"]
    E -. Invalid input .-> M["400 Bad Request"]
```

## 8.3 Backend Module Responsibilities

| Module | Responsibility |
|---|---|
| Auth | Registration, login, logout |
| Users | Profile management |
| Courses | Course information |
| Outcomes | Employment outcome information |
| Chat | Counselling conversations |
| AI | Gemini API integration |
| Recommendations | Personalised course matching |
| Pathways | Career progression |
| Counsellors | Human escalation |
| Feedback | Confidence and sentiment data |
| Analytics | Admin dashboard statistics |

---

# 9. MongoDB Database Architecture

MongoDB Atlas will be the primary database.

Mongoose will be used to define and interact with MongoDB collections.

The initial system will use the following collections:

| Collection | Purpose |
|---|---|
| `users` | User identity and roles |
| `profiles` | Student and family information |
| `courses` | Vocational course information |
| `careeroutcomes` | Employment outcome records |
| `datasources` | Evidence and source information |
| `conversations` | Counselling sessions |
| `messages` | Chat messages |
| `counsellorrequests` | Human counselling requests |
| `feedback` | User feedback and confidence scores |

## 9.1 Relationship Strategy

MongoDB supports document embedding and references.

SkillSaathi AI will use both where appropriate.

### Referenced Documents

Use references for records that have independent lifecycles.

Examples:

- Users and profiles.
- Courses and career outcomes.
- Conversations and messages.
- Counsellor requests and assigned counsellors.

### Embedded Documents

Use embedded data for small information groups that are generally accessed together.

Examples:

- User career interests.
- Optional profile preferences.
- Small metadata objects.
- Course eligibility summaries.

## 9.2 Data Access Principles

- Use indexed fields for frequently queried data.
- Apply pagination to large lists.
- Validate ObjectId values.
- Avoid returning private fields in API responses.
- Use database projections when only selected fields are needed.
- Use aggregation pipelines for admin statistics.
- Use references rather than duplicating large records.

The complete collection structures and sample documents will be defined in `DATABASE_SCHEMA.md`.

---

# 10. Career Recommendation Architecture

The initial recommendation engine will use rule-based scoring.

A machine learning model is not required for the hackathon MVP.

## 10.1 Recommendation Flow

```mermaid
flowchart TD
    A["Student Profile"] --> B["Extract Preferences"]
    B --> C["Fetch Course Records"]
    C --> D["Check Course Eligibility"]
    D --> E["Remove Ineligible Courses"]
    E --> F["Calculate Recommendation Scores"]
    F --> G["Sort Matching Courses"]
    G --> H["Return Top Recommendations"]
    H --> I["Explain Why Each Course Matches"]
```

## 10.2 Recommendation Factors

| Factor | Weight |
|---|---:|
| Interest Match | 35% |
| Educational Eligibility | 25% |
| Local Opportunities | 20% |
| Career Goal Match | 20% |

Score formula:

`Final Score = (Interest × 0.35) + (Eligibility × 0.25) + (Location × 0.20) + (Career Goal × 0.20)`

Each factor is scored from 0 to 100.

Eligibility must be treated as a mandatory constraint, not merely a score. A course must not be recommended as eligible when its actual admission requirements are not satisfied.

---

# 11. Multilingual Architecture

Initial supported languages:

- English (`en`).
- Bengali (`bn`).
- Hindi (`hi`).

Future languages may include:

- Odia.
- Tamil.
- Telugu.
- Marathi.
- Gujarati.
- Other Indian languages.

## 11.1 Language Handling

The language system will have two independent responsibilities.

### Interface Translation

Store interface labels in frontend translation dictionaries.

Example structure:

```text
src/
└── locales/
    ├── en/
    │   └── common.json
    ├── bn/
    │   └── common.json
    └── hi/
        └── common.json
```

### AI Response Language

Send the user's selected language to the backend.

The AI service will instruct Gemini to respond in that language while preserving the meaning of career information.

The language preference should be stored in the user's profile.

### Optional Voice Architecture

Voice services can be integrated later.

```mermaid
flowchart TD
    A["User Voice Input"] --> B["Speech-to-Text Service"]
    B --> C["Recognized Text"]
    C --> D["AI Counselling API"]
    D --> E["Gemini Response"]
    E --> F["Text-to-Speech Service"]
    F --> G["Spoken Response"]
```

The voice provider should be accessed through the backend or an appropriately secured speech integration. Direct exposure of provider credentials in frontend code is prohibited.

---

# 12. API Communication Architecture

The frontend and backend will communicate using REST APIs over HTTPS.

## 12.1 API Base URL

Development:

```text
http://localhost:5000/api/v1
```

Production:

```text
https://your-backend-domain.onrender.com/api/v1
```

## 12.2 API Communication Flow

1. React component triggers an action.
2. Frontend service calls the relevant API endpoint.
3. Axios sends an HTTP request.
4. Express receives the request.
5. Middleware authenticates and validates the request.
6. Controller invokes the required service.
7. Service interacts with MongoDB or Gemini.
8. Express returns a JSON response.
9. Frontend updates the interface.

## 12.3 Standard Response Format

Success:

```json
{
  "success": true,
  "message": "Request completed successfully",
  "data": {}
}
```

Failure:

```json
{
  "success": false,
  "message": "Unable to process the request",
  "error": {
    "code": "VALIDATION_ERROR",
    "details": []
  }
}
```

Exact endpoints, HTTP methods, request bodies, response fields and status codes will be defined in `API_DOCUMENTATION.md`.

---

# 13. Project Folder and File Structure

The project will use a root directory containing two separate applications:

- `client` – React frontend.
- `server` – Express backend.

Documentation will be maintained at the root level.

## 13.1 Root Folder Structure

```text
skillsaathi-ai/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── server/
│   ├── src/
│   ├── package.json
│   └── .env.example
│
├── docs/
│   ├── PROJECT_REQUIREMENT_DOCUMENT.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.md
│   ├── API_DOCUMENTATION.md
│   ├── RULES.md
│   ├── PHASES.md
│   ├── DESIGN.md
│   └── MEMORY.md
│
├── .gitignore
├── README.md
└── package.json
```

## 13.2 Frontend Folder Structure

```text
client/
│
├── public/
│   ├── images/
│   ├── icons/
│   └── favicon.ico
│
├── src/
│   │
│   ├── assets/
│   │   ├── images/
│   │   └── logos/
│   │
│   ├── components/
│   │   ├── ui/                 # shadcn/ui components
│   │   │   ├── button.jsx
│   │   │   ├── card.jsx
│   │   │   ├── dialog.jsx
│   │   │   ├── input.jsx
│   │   │   └── dropdown-menu.jsx
│   │   │
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Loader.jsx
│   │   │   └── Modal.jsx
│   │   │
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── DashboardLayout.jsx
│   │   │
│   │   └── chat/
│   │       ├── ChatWindow.jsx
│   │       ├── ChatMessage.jsx
│   │       ├── ChatInput.jsx
│   │       └── LanguageSelector.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Onboarding.jsx
│   │   │
│   │   ├── student/
│   │   │   └── StudentDashboard.jsx
│   │   │
│   │   ├── parent/
│   │   │   └── ParentDashboard.jsx
│   │   │
│   │   ├── counselling/
│   │   │   └── CounsellingPage.jsx
│   │   │
│   │   ├── career/
│   │   │   ├── CareerExplorer.jsx
│   │   │   └── CareerPathway.jsx
│   │   │
│   │   ├── counsellor/
│   │   │   └── CounsellorDashboard.jsx
│   │   │
│   │   └── admin/
│   │       ├── AdminDashboard.jsx
│   │       ├── CourseManagement.jsx
│   │       └── OutcomeManagement.jsx
│   │
│   ├── features/
│   │   ├── auth/
│   │   ├── profile/
│   │   ├── counselling/
│   │   ├── recommendations/
│   │   ├── courses/
│   │   ├── analytics/
│   │   └── feedback/
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── LanguageContext.jsx
│   │   └── ChatContext.jsx
│   │
│   ├── hooks/
│   │   ├── useAuth.js
│   │   └── useLanguage.js
│   │
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── chatService.js
│   │   ├── courseService.js
│   │   └── analyticsService.js
│   │
│   ├── locales/
│   │   ├── en/
│   │   ├── bn/
│   │   └── hi/
│   │
│   ├── routes/
│   │   ├── AppRouter.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── RoleRoute.jsx
│   │
│   ├── utils/
│   │   ├── formatters.js
│   │   └── constants.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env.example
├── package.json
└── vite.config.js
```

## 13.3 Backend Folder Structure

```text
server/
│
├── src/
│   │
│   ├── config/
│   │   ├── database.js
│   │   ├── env.js
│   │   └── gemini.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Profile.js
│   │   ├── Course.js
│   │   ├── CareerOutcome.js
│   │   ├── DataSource.js
│   │   ├── Conversation.js
│   │   ├── Message.js
│   │   ├── CounsellorRequest.js
│   │   └── Feedback.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── user.routes.js
│   │   ├── course.routes.js
│   │   ├── outcome.routes.js
│   │   ├── chat.routes.js
│   │   ├── recommendation.routes.js
│   │   ├── pathway.routes.js
│   │   ├── counsellor.routes.js
│   │   ├── feedback.routes.js
│   │   └── analytics.routes.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── user.controller.js
│   │   ├── course.controller.js
│   │   ├── outcome.controller.js
│   │   ├── chat.controller.js
│   │   ├── recommendation.controller.js
│   │   ├── counsellor.controller.js
│   │   ├── feedback.controller.js
│   │   └── analytics.controller.js
│   │
│   ├── services/
│   │   ├── auth.service.js
│   │   ├── user.service.js
│   │   ├── course.service.js
│   │   ├── careerData.service.js
│   │   ├── gemini.service.js
│   │   ├── chat.service.js
│   │   ├── recommendation.service.js
│   │   ├── counsellor.service.js
│   │   ├── feedback.service.js
│   │   └── analytics.service.js
│   │
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   ├── role.middleware.js
│   │   ├── validate.middleware.js
│   │   ├── rateLimit.middleware.js
│   │   ├── notFound.middleware.js
│   │   └── error.middleware.js
│   │
│   ├── validators/
│   │   ├── auth.validator.js
│   │   ├── user.validator.js
│   │   ├── chat.validator.js
│   │   ├── course.validator.js
│   │   └── counsellor.validator.js
│   │
│   ├── prompts/
│   │   ├── system.prompt.js
│   │   ├── parent.prompt.js
│   │   └── student.prompt.js
│   │
│   ├── utils/
│   │   ├── ApiError.js
│   │   ├── ApiResponse.js
│   │   ├── asyncHandler.js
│   │   └── logger.js
│   │
│   ├── constants/
│   │   ├── roles.js
│   │   ├── languages.js
│   │   └── concerns.js
│   │
│   ├── app.js
│   └── server.js
│
├── tests/
│   ├── auth.test.js
│   ├── chat.test.js
│   └── recommendation.test.js
│
├── .env.example
└── package.json
```

## 13.4 Folder Responsibilities

### Frontend

| Folder | Responsibility |
|---|---|
| `components` | Reusable UI components |
| `components/ui` | Reusable shadcn/ui components |
| `pages` | Main route-level pages |
| `features` | Feature-specific UI and logic |
| `context` | Shared application state |
| `hooks` | Reusable React hooks |
| `services` | Backend API calls |
| `routes` | Routing and route protection |
| `locales` | Language translations |
| `utils` | Frontend helper functions |

### Backend

| Folder | Responsibility |
|---|---|
| `config` | Database and service configuration |
| `models` | Mongoose schemas |
| `routes` | Express endpoints |
| `controllers` | HTTP request handlers |
| `services` | Business logic |
| `middleware` | Authentication and validation |
| `validators` | Zod schemas |
| `prompts` | Gemini system prompts |
| `utils` | Shared backend utilities |
| `constants` | Application constants |
| `tests` | Backend tests |

This structure is the planned architecture. Folders that are unnecessary for the MVP may remain unimplemented until their development phase.

---

# 14. Authentication and Security Architecture

## 14.1 Authentication

The system must authenticate users before granting access to protected resources.

The planned authentication flow is:

1. User submits login credentials.
2. Express validates the input.
3. Backend verifies the user.
4. Password is checked using a password-hashing library.
5. Authentication token is issued.
6. Frontend stores the authentication state.
7. Protected API requests include the token.
8. Backend validates the token on each protected request.

Preferred browser authentication approach:

- JWT stored in a Secure, HttpOnly cookie.
- Appropriate SameSite cookie policy.
- HTTPS in production.
- CSRF protection where required by the chosen cookie configuration.

If bearer-token authentication is selected instead, do not store long-lived sensitive tokens in localStorage. The implementation must follow one documented authentication strategy consistently.

## 14.2 Security Boundaries

### Frontend

Allowed:

- Public API URLs.
- Public UI configuration.
- User-facing validation.
- Temporary display state.

Not allowed:

- Gemini secret API key.
- MongoDB connection string.
- Password hashing logic as the security boundary.
- Administrator permission enforcement.

### Backend

Responsible for:

- Secret management.
- Authentication.
- Authorisation.
- Input validation.
- Database access.
- Gemini API calls.
- Sensitive business rules.

### Database

Must:

- Store only required information.
- Restrict access through the backend.
- Avoid exposing private user information.
- Use suitable database credentials.
- Support regular backups according to deployment needs.

## 14.3 Environment Variables

Frontend `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

Backend `.env.example`:

```env
PORT=5000
NODE_ENV=development

CLIENT_URL=http://localhost:5173

MONGODB_URI=your_mongodb_connection_string

GEMINI_API_KEY=your_gemini_api_key

JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=1d
```

Never commit real `.env` files to GitHub.

Vite environment variables prefixed with `VITE_` are exposed to the browser. Secret credentials must never use this prefix.

---

# 15. Error Handling and Reliability

The backend will use centralised error handling.

Each request should follow a predictable response format.

## 15.1 Expected Error Categories

| Error | HTTP Status |
|---|---:|
| Invalid request | 400 |
| Unauthenticated user | 401 |
| Insufficient permission | 403 |
| Resource not found | 404 |
| Duplicate resource | 409 |
| Rate limit exceeded | 429 |
| External AI service failure | 502 / 503 |
| Internal server failure | 500 |

## 15.2 AI Failure Handling

If Gemini is unavailable:

1. Catch the provider error.
2. Log technical details securely.
3. Avoid exposing API credentials or internal errors.
4. Return a friendly message.
5. Preserve the user's submitted question where appropriate.
6. Offer retry or human counselling.

The application must not generate fabricated answers as a silent fallback when the AI provider fails.

## 15.3 Database Failure Handling

If MongoDB is unavailable:

- Return an appropriate service error.
- Do not pretend that data was saved.
- Avoid returning unverified cached employment information.
- Log the failure for debugging.

---

# 16. Deployment Architecture

SkillSaathi AI will use separate frontend and backend deployments.

## 16.1 Frontend Deployment

Platform: Vercel.

Deployment process:

1. Push frontend code to GitHub.
2. Connect the repository to Vercel.
3. Set the frontend root directory to `client`.
4. Configure the production build.
5. Add the production backend API URL.
6. Deploy the frontend.

Expected production URL:

```text
https://skillsaathi-ai.vercel.app
```

## 16.2 Backend Deployment

Platform: Render.

Deployment process:

1. Push backend code to GitHub.
2. Create a Render Web Service.
3. Set the root directory to `server`.
4. Configure the Node.js environment.
5. Set the build and start commands.
6. Add backend environment variables.
7. Configure production CORS.
8. Deploy the API.

Expected backend URL:

```text
https://skillsaathi-api.onrender.com
```

## 16.3 Database Deployment

Platform: MongoDB Atlas.

Responsibilities:

- Create a MongoDB Atlas cluster.
- Create database credentials.
- Configure network access securely.
- Add production connection string to Render.
- Create required collections and indexes.
- Seed initial vocational course data.

## 16.4 Deployment Diagram

```mermaid
flowchart TB
    USER["Browser / Mobile Browser"]

    subgraph VERCEL["Vercel"]
        FRONTEND["React + Vite Application"]
    end

    subgraph RENDER["Render"]
        BACKEND["Node.js + Express API"]
        AI["Gemini Integration Service"]
    end

    subgraph CLOUD["External Services"]
        MONGO[("MongoDB Atlas")]
        GEMINI["Google Gemini API"]
    end

    USER -->|HTTPS| FRONTEND
    FRONTEND -->|HTTPS REST API| BACKEND
    BACKEND --> MONGO
    BACKEND --> AI
    AI -->|Secure server-side request| GEMINI
```

---

# 17. Performance and Scalability

The initial architecture is designed for a hackathon MVP.

The following practices should be adopted:

- Paginate course and conversation lists.
- Index frequently queried MongoDB fields.
- Limit chat message history sent to Gemini.
- Use bounded request sizes.
- Set timeouts for external API calls.
- Avoid unnecessary repeated database queries.
- Use lazy loading for larger frontend pages.
- Cache only appropriate, non-sensitive reference data where beneficial.

Potential future improvements:

- Dedicated job queue for long-running operations.
- MongoDB text or vector search for advanced retrieval.
- Redis caching.
- Separate AI services.
- Background analytics processing.
- Real-time chat using WebSockets.
- Separate microservices if actual scale and operational needs justify them.

These are future options, not requirements for the first version.

---

# 18. External Integrations

## 18.1 Gemini API

Purpose:

- Natural-language career counselling.
- Multilingual responses.
- Parent concern resolution.
- Career explanations.

Access:

- Backend only.
- Credentials stored in Render environment variables.
- Requests validated and limited before reaching the provider.

## 18.2 Career Data Sources

Potential sources include:

- National Qualifications Register.
- Directorate General of Training.
- National Career Service.
- Skill India Digital Hub.
- Official training provider reports.

Data should be reviewed and imported into MongoDB through a controlled process.

External sources should not automatically be treated as verified merely because a record was retrieved.

## 18.3 Optional Speech Integration

Future integration may use BHASHINI or another supported speech provider for Indian language speech-to-text and text-to-speech.

Speech processing is not a dependency for the initial text-based AI counselling system.

---

# 19. Development Architecture Rules

All developers should follow these architectural principles:

1. Keep frontend and backend in separate directories.
2. Use React components for UI.
3. Use React Context only for shared state.
4. Use React Router for page navigation.
5. Communicate with the backend through API services.
6. Keep all database access inside backend services and models.
7. Keep Gemini API calls inside backend services.
8. Use Zod to validate API inputs.
9. Keep route handlers thin.
10. Keep business logic inside service modules.
11. Use Mongoose for MongoDB operations.
12. Use environment variables for secrets.
13. Apply role-based authorisation on the backend.
14. Use consistent API response formats.
15. Handle errors centrally.
16. Keep career outcome claims traceable to sources.

Detailed implementation rules will be defined separately in `RULES.md`.

---

# 20. Architecture Summary

SkillSaathi AI follows a client-server architecture with a React frontend and a modular Node.js/Express backend.

The frontend provides the user experience for students, parents, counsellors, and administrators.

The backend handles authentication, business logic, recommendations, database communication, and AI integration.

MongoDB Atlas stores structured vocational education data, user profiles, conversations, and analytics-related records.

Gemini provides multilingual conversational intelligence. Career information is retrieved from the database before relevant employment claims are generated.

The application is deployed using Vercel for the frontend, Render for the backend, and MongoDB Atlas for persistent data storage.

This architecture provides a manageable foundation for developing the hackathon MVP while allowing future expansion.

---

**Document:** `ARCHITECTURE.md`  
**Version:** 1.0  
**Project:** SkillSaathi AI  
**Next Document:** `DATABASE_SCHEMA.md`