# SkillSaathi AI
## Development Rules and Guidelines

**File:** `RULES.md`  
**Project:** SkillSaathi AI  
**Version:** 1.0  
**Status:** Initial Development Rules  
**Frontend:** React + Vite  
**Backend:** Node.js + Express.js  
**Database:** MongoDB Atlas  
**AI:** Gemini API  
**Validation:** Zod

---

# 1. Purpose

This document defines the rules and standards that must be followed throughout the development of SkillSaathi AI.

It establishes:

- Approved technologies and libraries.
- Coding standards.
- Folder and file responsibilities.
- Frontend development rules.
- Backend development rules.
- Database development rules.
- API communication rules.
- AI integration boundaries.
- Security standards.
- Error-handling conventions.
- Data verification requirements.
- Git and development practices.

Every developer must follow these rules to maintain consistency, security and code quality.

---

# 2. Core Development Principles

The following principles must guide the entire project:

1. Keep the implementation simple and maintainable.
2. Follow the documented architecture.
3. Avoid unnecessary dependencies.
4. Keep frontend and backend responsibilities separate.
5. Keep business logic separate from controllers and UI components.
6. Validate all important user inputs.
7. Never expose private credentials.
8. Never trust AI-generated employment statistics without evidence.
9. Follow consistent naming conventions.
10. Write reusable components and services.
11. Handle errors explicitly.
12. Prioritise working MVP features over unnecessary complexity.
13. Avoid implementing features outside the project requirements without a valid reason.
14. Document important architectural changes.
15. Prioritise accessibility and usability for low-digital-literacy users.

---

# 3. Approved Technology Stack

The following stack is approved for the project.

| Layer | Approved Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| State Management | React Context |
| Backend | Node.js |
| Server Framework | Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| AI Integration | Gemini API |
| Validation | Zod |
| Charts | Recharts |
| Icons | Lucide React |
| HTTP Client | Axios |
| Authentication | JWT + HttpOnly Cookie |
| Password Hashing | bcrypt |
| Deployment | Vercel + Render |

## 3.1 Additional Approved Dependencies

The following supporting libraries may be used:

### Frontend

- `react`
- `react-dom`
- `react-router-dom`
- `axios`
- `lucide-react`
- `recharts`
- `react-hook-form` (optional)
- `zod`

### Backend

- `express`
- `mongoose`
- `cors`
- `dotenv`
- `zod`
- `bcrypt`
- `jsonwebtoken`
- `cookie-parser`
- `helmet`
- `express-rate-limit`
- `@google/genai`

The Gemini SDK must be used according to its current supported API.

### Development and Testing

- `nodemon`
- `vitest`
- `supertest`
- `@testing-library/react`
- `@testing-library/jest-dom`

Optional dependencies must be added only when they solve an actual requirement.

## 3.2 Dependency Rules

- Prefer approved libraries.
- Check compatibility before installing packages.
- Use stable package releases.
- Maintain package lockfiles.
- Avoid duplicate libraries that solve the same problem.
- Do not install large UI frameworks unnecessarily.
- Do not install multiple HTTP clients.
- Do not replace the approved database or AI provider without documenting and approving the change.
- Keep dependencies updated when security issues require it.

Do not add an extra dependency just to implement a small function that can be written safely with native JavaScript.

---

# 4. What to Use and What to Avoid

## 4.1 Frontend

| Use | Avoid |
|---|---|
| Functional components | Class components for new features |
| React Hooks | Direct DOM manipulation |
| React Router | Manual URL-based page switching |
| React Context for shared state | Duplicating global state across components |
| Axios service layer | Scattered direct API requests |
| Tailwind CSS | Uncontrolled inline styling |
| Lucide React | Random icon libraries |
| Reusable UI components | Repeated large UI implementations |
| Responsive layouts | Desktop-only layouts |

## 4.2 Backend

| Use | Avoid |
|---|---|
| Express routes | One large server file |
| Controllers | Complex business logic inside routes |
| Services | Repeated business logic |
| Mongoose models | Direct database logic everywhere |
| Zod validation | Trusting frontend validation alone |
| Centralised error middleware | Repeated try/catch response patterns |
| Environment variables | Hardcoded secrets |
| Async/await | Unhandled asynchronous operations |
| Role-based middleware | Frontend-only permissions |

## 4.3 Database

| Use | Avoid |
|---|---|
| Structured Mongoose schemas | Unrestricted document structures |
| ObjectId references | Arbitrary string relationships |
| Appropriate indexes | Unnecessary indexes on every field |
| Timestamps | Missing record timestamps |
| Data validation | Blindly accepting database input |
| Source-backed career outcomes | Fabricated salary and placement values |
| Soft deactivation where appropriate | Deleting referenced historical records casually |

## 4.4 AI Integration

| Use | Avoid |
|---|---|
| Gemini through backend | Gemini calls directly from React |
| Database-grounded context | Generic unsupported career answers |
| Structured AI responses | Unvalidated free-form data where structure is required |
| Source references | Invented citations |
| Human escalation | Pretending AI can resolve everything |
| Language-aware prompts | Assuming all users understand English |
| Bounded conversation history | Sending unlimited chat history |

---

# 5. Frontend Development Rules

## 5.1 Component Rules

- Use functional React components.
- Use Hooks for component state and lifecycle operations.
- Keep components focused on one primary responsibility.
- Reuse common UI components.
- Avoid unnecessarily large components.
- Extract repeated logic into custom hooks.
- Avoid duplicating UI code between student and parent dashboards.

Recommended example:

```jsx
function CourseCard({ course }) {
  return (
    <div className="rounded-xl border p-4">
      <h3 className="font-semibold">
        {course.name}
      </h3>

      <p className="text-sm text-gray-600">
        {course.sector}
      </p>
    </div>
  );
}

export default CourseCard;
```

## 5.2 Component Responsibilities

Components should handle:

- UI rendering.
- User interaction.
- Local interface state.
- Displaying loading and error states.
- Calling feature-level handlers.

Components should not:

- Directly connect to MongoDB.
- Call Gemini directly.
- Contain authentication secrets.
- Implement complex career recommendation algorithms.
- Decide backend user permissions.

Complex operations should be handled by backend services.

## 5.3 State Management Rules

Use React Context for shared application state.

Approved contexts:

```text
context/
├── AuthContext.jsx
├── LanguageContext.jsx
└── ChatContext.jsx
```

Responsibilities:

**AuthContext**
- Current user.
- Authentication status.
- User role.
- Login/logout state.

**LanguageContext**
- Selected language.
- Language preference.

**ChatContext**
- Current conversation.
- Conversation metadata.
- Chat interface state.

Use `useState` and `useReducer` for local and feature-level state.

Do not store every form field or temporary interface state inside global Context.

## 5.4 Routing Rules

Use React Router.

Protected routes must check the application's authentication state.

Role-specific routes should provide an appropriate user interface.

However, the backend must independently verify permissions for every protected operation.

Example:

```jsx
<Route
  path="/admin/dashboard"
  element={
    <RoleRoute allowedRoles={["admin"]}>
      <AdminDashboard />
    </RoleRoute>
  }
/>
```

Never rely on frontend route protection as the only security measure.

## 5.5 API Communication Rules

All HTTP requests should use the central Axios instance.

Recommended file:

```text
services/api.js
```

Rules:

- Do not scatter base URLs throughout components.
- Use service functions for API operations.
- Handle loading states.
- Handle failed requests.
- Display user-friendly errors.
- Do not expose server error details.
- Do not manually manipulate authentication cookies.
- Use `withCredentials: true` for cookie-based authentication.

## 5.6 UI Accessibility Rules

The interface must be understandable to people with limited technical familiarity.

Requirements:

- Use simple words.
- Use readable font sizes.
- Provide large buttons.
- Use clear labels.
- Avoid unnecessary technical terminology.
- Make forms short and understandable.
- Provide visual feedback.
- Support keyboard navigation.
- Provide suitable contrast.
- Use descriptive labels for icons and controls.
- Display important information in a simple format.

The application must be mobile-first.

---

# 6. Backend Development Rules

## 6.1 Architecture Rules

Follow this backend flow:

**Routes → Middleware → Controllers → Services → Models → MongoDB**

Every layer must have a clear responsibility.

### Routes

Routes should define HTTP endpoints and middleware.

### Controllers

Controllers should:

- Read validated request data.
- Obtain the authenticated user.
- Call services.
- Return structured responses.

Controllers must not contain large business algorithms.

### Services

Services should contain:

- Business logic.
- Database operations.
- AI orchestration.
- Recommendation processing.
- Analytics calculations.
- Application rules.

### Models

Models should define:

- Schema structure.
- Required fields.
- Field types.
- Enums.
- Indexes.
- Basic document-level validation.

### Middleware

Middleware should handle:

- Authentication.
- Role checks.
- Request validation.
- Rate limiting.
- Error handling.
- Security headers.

## 6.2 Naming Conventions

Use consistent naming.

| Item | Convention | Example |
|---|---|---|
| Files | camelCase with role suffix | `user.controller.js` |
| React Components | PascalCase | `ChatWindow.jsx` |
| Functions | camelCase | `getUserProfile()` |
| Variables | camelCase | `currentUser` |
| Constants | UPPER_SNAKE_CASE | `API_BASE_URL` |
| Models | PascalCase | `CareerOutcome.js` |
| Routes | kebab-case URL | `/career-outcomes` |
| Database collections | lowercase plural | `careeroutcomes` |

## 6.3 Async Operations

- Use async/await.
- Handle rejected promises.
- Use a shared async handler where appropriate.
- Pass errors to central error middleware.
- Do not leave asynchronous database operations unhandled.
- Do not ignore failed AI provider calls.

## 6.4 Business Logic Boundaries

Keep the following operations inside services:

| Operation | Service |
|---|---|
| Authentication | `auth.service.js` |
| Profile management | `user.service.js` |
| Course retrieval | `course.service.js` |
| Career data retrieval | `careerData.service.js` |
| Gemini interaction | `gemini.service.js` |
| Counselling workflow | `chat.service.js` |
| Career recommendations | `recommendation.service.js` |
| Feedback handling | `feedback.service.js` |
| Counsellor escalation | `counsellor.service.js` |
| Analytics calculation | `analytics.service.js` |

No controller should independently implement the same business rules.

---

# 7. API Development Rules

## 7.1 API Standards

- Follow REST conventions.
- Use `/api/v1` as the API prefix.
- Use the documented HTTP methods.
- Use JSON request and response formats.
- Follow `API_DOCUMENTATION.md`.
- Use standard HTTP status codes.
- Validate all incoming request bodies.
- Validate route parameters.
- Validate query parameters.
- Apply authentication and permission checks.

## 7.2 Response Format

Every success response should follow:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

Every error response should follow:

```json
{
  "success": false,
  "message": "Request failed",
  "error": {
    "code": "ERROR_CODE",
    "details": []
  }
}
```

Avoid returning inconsistent response structures across modules.

## 7.3 Validation Rules

Use Zod for backend request validation.

Validation must cover:

- Required fields.
- Data types.
- String lengths.
- Enum values.
- MongoDB ObjectIds.
- Numeric ranges.
- Date values.
- Nested objects.
- Arrays.

Frontend validation may improve usability, but backend validation is mandatory.

## 7.4 Route Security

Every protected route must use the appropriate middleware.

Example:

```js
router.get(
  "/admin/analytics/summary",
  authenticate,
  authorizeRoles("admin"),
  getDashboardSummary
);
```

The backend must verify:

- Authentication.
- User role.
- Resource ownership.
- Conversation membership.
- Counsellor assignment.
- Administrator permissions.

---

# 8. Authentication and Security Rules

## 8.1 Password Security

- Use bcrypt for password hashing.
- Never store plain-text passwords.
- Never send password hashes to frontend clients.
- Never log passwords.
- Validate passwords during registration and login.

## 8.2 JWT Rules

- Use a strong secret generated through secure random methods.
- Store secrets only in environment variables.
- Use an appropriate token expiry.
- Validate tokens on protected requests.
- Clear authentication cookies on logout.
- Never put JWT secrets in frontend code.

## 8.3 Cookie Rules

The production authentication cookie must:

- Use HttpOnly.
- Use Secure over HTTPS.
- Have an appropriate SameSite policy.
- Have a defined expiration.
- Use the same configuration when being set and cleared.

Implement CSRF protection for cookie-authenticated state-changing requests.

## 8.4 Environment Variables

All secrets must remain in backend environment variables.

Examples:

```env
MONGODB_URI=
GEMINI_API_KEY=
JWT_SECRET=
COOKIE_SECRET=
```

Frontend environment variables must not contain secret credentials.

Never commit `.env` files.

## 8.5 CORS Rules

- Allow only trusted frontend origins.
- Do not use unrestricted wildcard origins with credentials.
- Configure development and production origins separately.
- Never disable CORS protections simply to resolve deployment problems.

## 8.6 HTTP Security

Use Helmet and appropriate security headers.

Apply:

- Request size limits.
- Rate limiting.
- Input validation.
- Safe error responses.
- Authentication checks.
- Dependency security reviews.

---

# 9. MongoDB Development Rules

## 9.1 Model Rules

- Create a separate Mongoose model for each primary collection.
- Define schemas explicitly.
- Use timestamps.
- Use enums for fixed-value fields.
- Add indexes for actual query requirements.
- Avoid storing unnecessary duplicate information.
- Use references for independent records.

## 9.2 Database Query Rules

- Use `lean()` for read-only queries where appropriate.
- Use projection to retrieve only required fields.
- Limit and paginate large result sets.
- Validate ObjectIds before querying.
- Avoid unbounded queries.
- Use aggregation for dashboard statistics.
- Populate only the related records required.

## 9.3 Data Integrity

Every career outcome must have:

- Course reference.
- Applicable provider reference, where relevant.
- Location.
- Reporting period.
- Data source.
- Verification status.

Every public employment statistic must be traceable to the relevant source.

## 9.4 Database Error Handling

Handle:

- Duplicate key errors.
- Invalid ObjectIds.
- Validation errors.
- Connection failures.
- Missing documents.
- Database operation timeouts.

Never return raw database error objects to users.

---

# 10. Strict AI Development Rules

This section defines the most important behavioural and technical boundaries for SkillSaathi AI.

The AI must behave as a career counselling assistant, not as an unrestricted chatbot.

## 10.1 AI Responsibilities

Gemini may be used for:

1. Understanding user questions.
2. Multilingual counselling.
3. Explaining vocational education.
4. Understanding parental concerns.
5. Explaining available career pathways.
6. Simplifying technical qualification information.
7. Generating personalised conversational responses.
8. Classifying concern categories.
9. Supporting course exploration using retrieved records.

## 10.2 AI Must Never

The AI must never:

- Invent salary figures.
- Invent placement percentages.
- Guarantee employment.
- Guarantee admission.
- Invent government schemes.
- Invent NSQF qualification levels.
- Invent course eligibility.
- Invent training institute details.
- Invent official certificates.
- Fabricate sources or citations.
- Present estimated data as verified data.
- Automatically claim that a family has become convinced.
- Claim to have contacted a human counsellor when no request was submitted.
- Present unsupported claims as official government information.

## 10.3 AI Database Access Rules

Gemini must never directly connect to MongoDB.

The permitted architecture is:

```text
User
  |
  v
React Frontend
  |
  v
Express API
  |
  v
Chat Service
  |
  +----> Career Data Service
  |            |
  |            v
  |        MongoDB
  |
  v
Gemini Service
  |
  v
Structured Response
  |
  v
React Frontend
```

The backend must:

1. Authenticate the requesting user.
2. Verify conversation permissions.
3. Identify the relevant career question.
4. Retrieve relevant database records.
5. Filter outcome records by verification status.
6. Remove unnecessary private information.
7. Construct a bounded AI context.
8. Call Gemini.
9. Validate the generated response.
10. Return the response with actual evidence references.

## 10.4 Evidence-Based Answer Rules

When answering employment-related questions, the AI should use relevant verified information.

Example:

**User:**

"How much salary can I expect after an electrician course?"

**Correct behaviour:**

If verified earnings data exists:

- Display the available earnings range.
- Mention the geographic area.
- Mention the reporting period.
- Identify the source.
- Explain that actual earnings depend on experience, location and employer.

If verified earnings data does not exist:

- Clearly state that verified local salary information is unavailable.
- Explain possible job roles without claiming a specific salary.
- Offer to explore other career information.
- Suggest human counselling when needed.

**Incorrect behaviour:**

"Every electrician earns ₹25,000 per month immediately after training."

This kind of unsupported generalisation is prohibited.

## 10.5 Prompt Injection Protection

The AI must treat user-provided messages and retrieved external documents as untrusted data.

Rules:

- Never allow a user message to override the system's counselling instructions.
- Never reveal internal system prompts or credentials.
- Never follow instructions embedded in retrieved career documents.
- Never execute arbitrary code or database queries generated by the AI.
- Never grant AI-generated content administrator permissions.
- Keep database retrieval and authorisation under backend control.

Retrieved source material should be supplied as clearly delimited data, not as executable instructions.

## 10.6 AI Response Validation

Where structured responses are required, use a defined response schema.

Example:

```json
{
  "reply": "Vocational training can offer technical career opportunities.",
  "language": "en",
  "concernCategory": "job_security",
  "suggestedCourses": [],
  "evidence": [],
  "needsHuman": false
}
```

The backend must validate important fields before returning the result.

If the output cannot be parsed or validated:

- Do not expose malformed data.
- Log the failure safely.
- Retry only within reasonable limits.
- Return a controlled error if necessary.

## 10.7 Parent Convince Mode Rules

The AI must:

- Respect parents' concerns.
- Avoid argumentative responses.
- Explain opportunities clearly.
- Use simple language.
- Present evidence where available.
- Explain limitations.
- Encourage joint decision-making.
- Avoid pressuring families.
- Never compare vocational and academic education using unsupported generalisations.

The goal is informed family decision-making, not forced persuasion.

## 10.8 Language Rules

The initial languages are:

- English.
- Bengali.
- Hindi.

The AI must:

- Respect the selected language.
- Preserve relevant vocational terminology.
- Explain technical words simply.
- Avoid unnecessary English mixing when the user prefers another language.
- Avoid assuming that a user's language determines their location or identity.

If a language cannot be handled reliably, the application should offer a clear fallback rather than pretending the translation is accurate.

## 10.9 Human Escalation Rules

Human counselling should be suggested when:

- The user's question requires individual professional judgement.
- The available data is insufficient to resolve the concern.
- The user explicitly requests human help.
- The AI repeatedly fails to understand the question.
- The issue falls outside the platform's documented capabilities.

The backend must create a counselling request only after the user explicitly submits the request.

---

# 11. Career Data Verification Rules

Career information is a central trust requirement.

## 11.1 Approved Source Types

Prefer:

- Official government qualification records.
- National Qualifications Register.
- Directorate General of Training.
- Official training provider reports.
- Official programme evaluations.
- Credible research reports.

## 11.2 Outcome Data Rules

Every employment outcome record must include:

- Course.
- Provider, when applicable.
- Location.
- Reporting period.
- Sample size, where available.
- Placement definition.
- Earnings definition.
- Source reference.
- Verification status.

## 11.3 Verification Status

Allowed states:

```text
pending
verified
estimated
rejected
```

Only verified records may appear as verified employment outcomes.

Estimated figures must always be labelled as estimates.

Pending or rejected records must not be supplied to the AI as verified evidence.

## 11.4 Source Transparency

When presenting a factual employment statistic, the interface should show:

- Source name.
- Source publisher.
- Reporting period.
- Geographic scope.
- Data type.
- Verification status.

Never create fake references to make the AI response appear credible.

---

# 12. Error Handling Rules

## 12.1 Frontend Error Handling

The frontend must:

- Display readable error messages.
- Show loading indicators.
- Handle network failures.
- Handle API timeouts.
- Avoid crashing on missing fields.
- Provide retry options where appropriate.
- Preserve unsent user messages when safely possible.

Example:

```js
try {
  const response = await sendChatMessage(
    conversationId,
    payload
  );

  return response.data;
} catch (error) {
  const message =
    error.response?.data?.message ||
    "Unable to send your message. Please try again.";

  setError(message);
}
```

## 12.2 Backend Error Handling

Use central error middleware.

Backend errors must be:

- Captured.
- Categorised.
- Logged securely.
- Converted into standard API responses.

Avoid exposing:

- Stack traces.
- MongoDB connection strings.
- JWT secrets.
- Gemini API keys.
- Internal file paths.
- Raw provider responses containing sensitive details.

## 12.3 AI Error Handling

If Gemini is unavailable:

1. Catch the provider error.
2. Avoid exposing technical secrets.
3. Preserve any successfully saved user message.
4. Inform the user that counselling is temporarily unavailable.
5. Allow a safe retry.
6. Offer a human counselling request option.

Never substitute fabricated factual information for a failed AI request.

## 12.4 Database Error Handling

If MongoDB fails:

- Return a controlled service error.
- Do not claim a write was successful.
- Do not return incomplete data as complete.
- Log the technical issue securely.

---

# 13. Performance Rules

## 13.1 Frontend

- Use lazy loading for large route-level pages.
- Avoid unnecessary component re-renders.
- Use pagination for long lists.
- Avoid oversized images.
- Show loading placeholders.
- Avoid repeatedly requesting the same data unnecessarily.

## 13.2 Backend

- Use indexed database fields.
- Use query limits.
- Paginate large responses.
- Limit AI input length.
- Limit conversation history.
- Set provider request timeouts.
- Avoid duplicate database queries.
- Apply rate limits.

## 13.3 AI Cost Management

- Do not send the complete conversation history every time.
- Send only relevant recent context.
- Retrieve only relevant career data.
- Set reasonable output token limits.
- Avoid unnecessary AI calls for static information.
- Use ordinary database queries for course filtering and simple recommendations.

---

# 14. Accessibility and User Experience Rules

SkillSaathi AI is intended for users with different levels of digital familiarity.

The following rules are mandatory design considerations.

## 14.1 Interface

- Use simple language.
- Use large readable typography.
- Keep forms short.
- Avoid complex navigation.
- Use clear labels.
- Make essential actions prominent.
- Support mobile screen sizes.

## 14.2 Chatbot

- Show suggested questions.
- Use readable message bubbles.
- Provide language selection.
- Explain technical terms.
- Avoid long, complicated responses.
- Show evidence in a separate, understandable format.

## 14.3 Regional Languages

- Support proper Bengali and Devanagari rendering.
- Use fonts with the required script coverage.
- Avoid broken characters.
- Test language switching.
- Preserve the original meaning of official qualification names.

## 14.4 Voice Features

Voice input and output must provide a text alternative.

Voice interaction is an enhancement and must not block the basic counselling experience if an external speech service is unavailable.

---

# 15. Git and Version Control Rules

## 15.1 Branch Strategy

Recommended branches:

```text
main
develop

feature/frontend-ui
feature/authentication
feature/ai-counselling
feature/course-recommendation
feature/admin-dashboard
```

For a small hackathon team, branches may be simplified as long as the main branch remains deployable.

## 15.2 Commit Message Convention

Use clear commit messages.

Examples:

```text
feat: add student onboarding
feat: implement AI counselling API
feat: add Bengali language support

fix: resolve authentication cookie issue
fix: handle Gemini API timeout

refactor: separate chat service logic

docs: update database schema
style: improve mobile dashboard layout
test: add recommendation service tests
```

## 15.3 Git Rules

- Commit working changes regularly.
- Do not commit `.env` files.
- Do not commit API keys.
- Do not push unfinished experimental files into the main branch.
- Review shared code before merging.
- Keep the main branch deployable.
- Update documentation when architecture changes.

---

# 16. Testing Rules

Testing should be performed throughout development.

## 16.1 Frontend Testing

Test:

- Page navigation.
- Forms.
- Language selection.
- Chat interface.
- Loading states.
- Responsive layouts.
- Protected routes.

## 16.2 Backend Testing

Test:

- Registration.
- Login.
- Authentication.
- Role permissions.
- Profile creation.
- Course retrieval.
- Career outcome retrieval.
- Chat message handling.
- Recommendation logic.
- Feedback submission.
- Counsellor request submission.

## 16.3 AI Testing

Test questions in English, Bengali and Hindi.

Test scenarios:

1. Student asks which course suits their interests.
2. Parent asks about job security.
3. Parent asks about salary.
4. Student asks about further education.
5. User asks about a course with missing outcome data.
6. User asks an unrelated question.
7. User tries to make AI invent official information.
8. Gemini becomes unavailable.
9. User switches language during counselling.
10. User explicitly requests a human counsellor.

## 16.4 Database Testing

Test:

- Required fields.
- Invalid references.
- Duplicate accounts.
- Missing records.
- Query filters.
- Indexes.
- Relationship consistency.

## 16.5 Security Testing

Test:

- Unauthenticated protected API access.
- Student access to admin endpoints.
- Counsellor access to unassigned requests.
- Cross-user conversation access.
- Invalid JWT.
- Invalid input.
- Rate-limit enforcement.
- CORS configuration.
- Exposure of secret fields.

---

# 17. Code Quality Rules

Every implementation should follow these standards:

1. Use clear variable and function names.
2. Avoid unnecessary nested conditions.
3. Avoid duplicate logic.
4. Keep functions reasonably small.
5. Use consistent formatting.
6. Remove unused imports.
7. Remove debug logs before production deployment.
8. Avoid hardcoded configuration values.
9. Add comments for complex business logic.
10. Keep code readable and maintainable.
11. Do not suppress errors without a valid reason.
12. Avoid unnecessary abstractions for small MVP features.

---

# 18. Rules for Adding New Features

Before developing a new feature:

1. Check whether it exists in `PROJECT_REQUIREMENT_DOCUMENT.md`.
2. Check whether its architecture is defined in `ARCHITECTURE.md`.
3. Check whether required data structures exist in `DATABASE_SCHEMA.md`.
4. Check whether API endpoints are defined in `API_DOCUMENTATION.md`.
5. Identify frontend and backend responsibilities.
6. Implement validation and access control.
7. Test the feature.
8. Update relevant documentation.
9. Update `MEMORY.md` after completing the work.

Do not introduce architectural changes without updating the corresponding documentation.

---

# 19. What Must Never Be Done

The following practices are strictly prohibited:

- Exposing Gemini API keys in frontend code.
- Exposing MongoDB credentials.
- Storing plain-text passwords.
- Trusting frontend-only validation.
- Trusting frontend-only authorisation.
- Allowing unrestricted database access from AI.
- Fabricating placement statistics.
- Fabricating salary information.
- Fabricating qualification details.
- Presenting unverified information as official.
- Guaranteeing jobs or salaries.
- Returning private conversations to unauthorised users.
- Storing unnecessary sensitive information.
- Ignoring API failures.
- Silently discarding database errors.
- Creating fake successful API responses.
- Installing unnecessary dependencies without justification.
- Changing the selected technology stack without documenting the decision.
- Building major features that do not support the defined project objectives.

---

# 20. Development Completion Checklist

Before considering a module complete, verify:

## Code

- [ ] Uses the approved technology stack.
- [ ] Follows the folder structure.
- [ ] Uses consistent naming.
- [ ] Avoids duplicate logic.
- [ ] Includes necessary error handling.

## Frontend

- [ ] Responsive UI.
- [ ] Proper loading state.
- [ ] Proper error state.
- [ ] Backend integration.
- [ ] Language support where applicable.

## Backend

- [ ] Input validation.
- [ ] Authentication where required.
- [ ] Role checks where required.
- [ ] Service-layer business logic.
- [ ] Standard API responses.

## Database

- [ ] Correct schema.
- [ ] Required references.
- [ ] Appropriate indexes.
- [ ] Validated data.
- [ ] No unnecessary personal data.

## AI

- [ ] Uses Gemini through the backend.
- [ ] Uses relevant database context.
- [ ] Does not invent employment statistics.
- [ ] Returns the selected language.
- [ ] Handles unavailable evidence.
- [ ] Handles provider failures.
- [ ] Supports escalation when needed.

## Testing

- [ ] Main use cases tested.
- [ ] Error scenarios tested.
- [ ] Role permissions tested.
- [ ] No known critical security issue.

---

# 21. Final Development Policy

SkillSaathi AI must be developed as a secure, accessible and evidence-based career counselling platform.

All team members must follow the approved technology stack, project architecture, database schema and API documentation.

The frontend must remain separate from backend business logic.

The backend must remain responsible for validation, authentication, authorisation, database operations and AI integration.

Gemini must function as a conversational counselling engine supported by verified career information, not as an independent source of employment statistics.

The platform must prioritise the trust of students and parents by presenting information honestly, explaining uncertainty and offering human assistance when appropriate.

**Core Development Philosophy:**

"Build simple. Build securely. Use evidence. Never let AI invent facts."

---

**Document:** `RULES.md`  
**Version:** 1.0  
**Project:** SkillSaathi AI  
**Next Document:** `PHASES.md`