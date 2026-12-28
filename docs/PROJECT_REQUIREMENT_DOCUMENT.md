# SkillSaathi AI

## Project Requirement Document

**File:** `PROJECT_REQUIREMENT_DOCUMENT.md`
**Project Type:** AI-Enabled Web Application
**Project Duration:** 24–48 Hours (Hackathon MVP)
**Version:** 1.0
**Status:** Initial Requirement Specification

---

# 1. Project Overview

## 1.1 Project Name

**SkillSaathi AI**

## 1.2 Project Tagline

"Your Skills. Your Future. Your Family's Confidence."

## 1.3 Project Description

SkillSaathi AI is an AI-powered, multilingual career counselling and family decision-support platform designed to promote vocational education and skill-based career opportunities in India.

The platform helps students explore suitable vocational courses based on their educational background, interests, location, and career aspirations.

Unlike traditional career guidance platforms that primarily focus on students, SkillSaathi AI also involves parents and family members in the decision-making process.

It uses an AI-powered conversational interface to address parental concerns regarding:

- Employment opportunities.
- Expected earning potential.
- Job security.
- Social recognition.
- Career growth.
- Further education opportunities.
- Vocational qualification and NSQF progression.

The platform provides evidence-based career information using a structured vocational education database.

It also provides a dashboard for administrators to understand family engagement, common parental concerns, and changes in confidence towards vocational education.

The application will support multiple Indian languages, with Bengali, Hindi, and English as the initial target languages.

---

# 2. Problem Statement

## 2.1 Background

In India, vocational education is often perceived as a less prestigious alternative to traditional academic and degree-based education.

Many students are interested in skill-based training but face resistance from parents and family members.

Parents may believe that vocational courses offer:

- Limited employment opportunities.
- Lower salaries.
- Less social recognition.
- Uncertain career growth.
- Fewer opportunities for higher education.

These perceptions can discourage students from enrolling in vocational training programmes or completing their courses.

Existing career guidance platforms generally focus on individual students and do not adequately address the concerns of parents.

There is a need for a platform that provides reliable career information and supports joint decision-making between students and their families.

## 2.2 Problem Being Solved

SkillSaathi AI aims to solve this problem by providing:

1. Personalised career counselling for students.
2. AI-powered counselling for parents and families.
3. Verified vocational education and employment information.
4. Regional-language accessibility.
5. Career progression explanations.
6. Human counsellor escalation.
7. Administrative insights into family engagement and parental resistance.

---

# 3. Project Objectives

The primary objectives are:

1. Help students identify suitable vocational career opportunities.
2. Improve parental understanding and acceptance of vocational education.
3. Provide reliable information about vocational courses and employment outcomes.
4. Explain NSQF qualifications and career progression in simple language.
5. Make career counselling accessible through multiple Indian languages.
6. Provide a conversational AI experience for students and parents.
7. Allow families to connect with human counsellors when necessary.
8. Help administrators identify common barriers to vocational education adoption.

---

# 4. Target Users

The platform will primarily serve four categories of users.

## 4.1 Students

**Description:**

Students who want to explore career opportunities through vocational education and skill-based training.

**Needs:**

- Discover suitable vocational courses.
- Understand eligibility requirements.
- Explore possible job roles.
- Understand earning potential.
- Compare career pathways.
- Get personalised career recommendations.

**Expected Actions:**

- Register or access the platform.
- Complete a career profile.
- Interact with the AI counsellor.
- Explore recommended courses.
- View career progression pathways.

## 4.2 Parents and Family Members

**Description:**

Parents or guardians who participate in decisions regarding a student's education and career.

**Needs:**

- Understand vocational education.
- Learn about employment opportunities.
- Get reliable salary and placement information.
- Understand career security and growth.
- Compare vocational and traditional education pathways.
- Receive counselling in familiar languages.

**Expected Actions:**

- Access family counselling.
- Ask questions through the AI chatbot.
- Explore career opportunities.
- Review verified outcome information.
- Provide feedback about their confidence in vocational education.
- Request human counselling.

## 4.3 Human Counsellors

**Description:**

Career guidance professionals who assist families when AI counselling is insufficient.

**Needs:**

- View assigned counselling requests.
- Understand the family's primary concerns.
- Respond to unresolved questions.
- Update request status.

**Expected Actions:**

- View pending requests.
- Contact families.
- Provide counselling.
- Update request status.

## 4.4 Administrators

**Description:**

Scheme administrators and authorised platform managers who monitor engagement and analyse parental resistance.

**Needs:**

- Monitor platform usage.
- Understand parental concerns.
- Identify geographical patterns.
- Monitor course interests.
- Analyse sentiment changes.
- Monitor human counselling requests.

**Expected Actions:**

- Access the administrative dashboard.
- View aggregated engagement statistics.
- Analyse parental concern categories.
- Monitor counselling requests.
- Manage vocational course information and data sources.

---

# 5. Core Features and Functional Requirements

## 5.1 User Interface and Authentication

The platform must provide a responsive and accessible interface.

**Requirements:**

- Landing page introducing SkillSaathi AI.
- Navigation between major application modules.
- Language selection.
- Student and parent access.
- Role-based authentication.
- Protected administrator routes.
- Responsive design for mobile, tablet, and desktop.

**Priority:** P0 – Essential.

## 5.2 Student and Family Onboarding

The platform must collect basic information to personalise counselling.

**Required Information:**

- Educational qualification.
- State and district.
- Career interests.
- Preferred language.
- Career aspirations.

**Optional Information:**

- Age group.
- Household income bracket.
- Preferred work environment.
- Parent's primary concerns.

**Requirements:**

- Simple, low-jargon forms.
- Input validation.
- Ability to update profile information.
- Avoid unnecessary personal information collection.

**Priority:** P0 – Essential.

## 5.3 AI-Powered Career Counselling Chatbot

The chatbot is the primary interaction module.

It must support conversations with students, parents, and families.

**Requirements:**

- Accept natural-language questions.
- Generate contextual responses.
- Support multiple Indian languages.
- Maintain conversation context.
- Explain vocational education in simple language.
- Answer career-related questions.
- Provide relevant course suggestions.
- Identify unresolved concerns.
- Recommend human counselling when necessary.

**Priority:** P0 – Essential.

## 5.4 Parent Convince Mode

This is one of the platform's primary differentiating features.

It is designed specifically to address parental hesitation towards vocational education.

**Requirements:**

- Identify common parental objections.
- Explain career opportunities using credible information.
- Address concerns about salaries and employment.
- Explain social and professional career opportunities.
- Present realistic career progression options.
- Avoid unsupported employment or salary guarantees.
- Encourage informed family decision-making.

**Supported Concern Categories:**

1. Income potential.
2. Job security.
3. Social recognition.
4. Career growth.
5. Higher education opportunities.
6. Training quality.
7. Workplace safety.

**Priority:** P0 – Essential.

## 5.5 Multilingual Support

The platform must support multiple Indian languages.

**Initial Languages:**

- English.
- Bengali.
- Hindi.

**Future Languages:**

- Odia.
- Marathi.
- Tamil.
- Telugu.
- Gujarati.
- Other supported Indian languages.

**Requirements:**

- Language selector.
- Language-specific chatbot responses.
- Translated interface labels.
- Preservation of conversation language.
- Support for multilingual user input.

**Optional Enhancement:**

- Speech-to-text.
- Text-to-speech.
- Voice-based counselling.

**Priority:** P0 for text; P1 for voice.

## 5.6 Career Recommendation System

The system must recommend vocational courses based on the student's profile.

**Recommendation Parameters:**

- Educational background.
- Personal interests.
- Career aspirations.
- Course eligibility.
- Location.
- Available training opportunities.

**Requirements:**

- Display relevant courses.
- Explain why a course is recommended.
- Display eligibility criteria.
- Show possible job roles.
- Allow users to explore course details.
- Avoid recommending courses for which eligibility requirements are not met.

**Priority:** P0 – Essential.

## 5.7 Verified Career Outcome Information

The platform must maintain a structured database of vocational education and employment information.

**Information to Store:**

- Course and trade details.
- Training provider information.
- NSQF qualification level.
- Job roles.
- Placement statistics.
- Average or reported earnings.
- Career progression options.
- Data source.
- Reporting period.
- Verification status.

**Requirements:**

- Display source information alongside statistics.
- Distinguish verified data from estimates.
- Show unavailable information clearly.
- Never fabricate salary or placement figures.
- Allow administrators to manage outcome information.

**Priority:** P0 – Essential.

## 5.8 NSQF Career Pathway Explorer

The platform must explain how vocational qualifications can lead to employment and further skill development.

**Requirements:**

- Display qualification levels.
- Explain relevant job roles.
- Show possible progression pathways.
- Explain further training opportunities.
- Explain relevant higher education options where applicable.

**Priority:** P1 – Important.

## 5.9 Human Counsellor Escalation

Users must have an option to request human assistance.

**Requirements:**

- Display a request counselling option.
- Collect the user's concern.
- Allow preferred contact method.
- Save the request.
- Assign a request status.
- Allow authorised counsellors to review requests.

**Request Statuses:**

- Pending.
- Assigned.
- In Progress.
- Resolved.
- Cancelled.

**Priority:** P1 – Important.

## 5.10 Admin Dashboard and Analytics

The administrator dashboard must provide insights into family engagement and parental resistance.

**Dashboard Metrics:**

- Total users.
- Total counselling sessions.
- Student engagement.
- Parent engagement.
- Most requested courses.
- Most common parental concerns.
- District-wise engagement.
- Counsellor requests.
- Sentiment distribution.
- Pre-counselling and post-counselling confidence changes.

**Requirements:**

- Visualise data using charts.
- Filter information by date and location.
- Display aggregated statistics.
- Protect private user conversations.
- Provide actionable insights.

**Priority:** P1 – Important.

## 5.11 Feedback and Sentiment Tracking

The platform must collect feedback to understand whether counselling improves family confidence.

**Requirements:**

- Ask users about their confidence before counselling.
- Ask the same question after counselling.
- Use a five-point confidence scale.
- Record concern categories.
- Analyse sentiment trends.
- Present aggregated results in the admin dashboard.

**Priority:** P1 – Important.

---

# 6. Non-Functional Requirements

## 6.1 Performance

- Pages should load efficiently.
- API responses should be reasonably fast.
- Database queries should be optimised.
- AI requests should provide loading indicators.
- Long-running operations should handle timeouts gracefully.

## 6.2 Security

- API keys must be stored in environment variables.
- Passwords must never be stored in plain text.
- Protected routes must require authentication.
- Role-based access control must be implemented.
- Input validation must be performed on the backend.
- User data must not be exposed to unauthorised users.

## 6.3 Accessibility

- Responsive mobile-first interface.
- Readable fonts.
- High-contrast text.
- Simple language.
- Clear navigation.
- Large interactive buttons.
- Support for voice interaction as an enhancement.

## 6.4 Reliability

- Graceful AI API failure handling.
- Database error handling.
- Validation of user inputs.
- Clear error messages.
- Fallback responses when verified data is unavailable.
- Human counselling escalation for unresolved issues.

## 6.5 Scalability

The application should be designed so that additional languages, courses, training providers, and administrative users can be supported without major architectural changes.

---

# 7. Technology Stack

The following technologies will be used for the development of SkillSaathi AI.

| Layer            | Technology           |
| ---------------- | -------------------- |
| Frontend         | React.js + Vite      |
| Styling          | Tailwind CSS         |
| Routing          | React Router         |
| State Management | React Context        |
| Backend          | Node.js + Express.js |
| Database         | MongoDB Atlas        |
| AI Integration   | Gemini API           |
| Validation       | Zod                  |
| Charts           | Recharts             |
| Icons            | Lucide React         |
| Deployment       | Vercel + Render      |

## 7.1 Frontend Responsibilities

- User interface.
- Navigation.
- Forms and validation feedback.
- AI chatbot interface.
- Course exploration.
- Career recommendations.
- Admin dashboard.
- API integration.

## 7.2 Backend Responsibilities

- Authentication and authorisation.
- User profile management.
- Course and career data management.
- AI API integration.
- Career recommendation processing.
- Conversation management.
- Counsellor request management.
- Analytics processing.

## 7.3 Database Responsibilities

MongoDB Atlas will store:

- User profiles.
- Courses.
- Career outcome records.
- Conversations.
- Chat messages.
- Counsellor requests.
- Feedback.
- Data sources.

## 7.4 AI Responsibilities

Gemini API will be used for:

- Multilingual conversations.
- Career explanations.
- Parent Convince Mode.
- Context-aware counselling.
- Natural-language understanding.
- Structured counselling responses.

The AI must use backend-provided career information for factual employment claims.

---

# 8. Application Modules

The application will contain the following major modules:

| Module                | Description                       |
| --------------------- | --------------------------------- |
| Authentication        | Login, registration and roles     |
| User Profile          | Student and family information    |
| AI Counsellor         | Conversational career guidance    |
| Parent Convince Mode  | Parental concern resolution       |
| Language Module       | Multilingual support              |
| Career Explorer       | Course discovery                  |
| Recommendation Engine | Personalised course suggestions   |
| Outcome Repository    | Verified employment information   |
| Career Pathway        | NSQF and career progression       |
| Counsellor Module     | Human escalation                  |
| Admin Dashboard       | Platform analytics                |
| Feedback Module       | Confidence and sentiment tracking |

---

# 9. User Journey

## 9.1 Student Journey

1. Student visits SkillSaathi AI.
2. Selects preferred language.
3. Creates or accesses their profile.
4. Provides educational and career information.
5. Interacts with the AI counsellor.
6. Receives personalised course recommendations.
7. Explores career opportunities.
8. Shares relevant information with parents.

## 9.2 Parent Journey

1. Parent opens SkillSaathi AI.
2. Selects their preferred language.
3. Enters family counselling mode.
4. Explains their concerns.
5. Receives evidence-based AI responses.
6. Explores career and employment information.
7. Reviews possible career progression.
8. Provides feedback.
9. Requests human counselling if necessary.

## 9.3 Administrator Journey

1. Administrator logs in.
2. Opens the analytics dashboard.
3. Views user engagement.
4. Analyses parental concerns.
5. Reviews district-wise trends.
6. Monitors counsellor requests.
7. Reviews aggregated sentiment changes.

---

# 10. Scope of the Hackathon MVP

The first version will focus on the essential features required to demonstrate the complete concept.

## 10.1 In Scope

- Responsive web application.
- Student and parent onboarding.
- Multilingual AI chatbot.
- English, Bengali and Hindi support.
- Parent Convince Mode.
- Basic career recommendation system.
- Structured vocational course database.
- Verified outcome information where available.
- Career pathway presentation.
- Basic admin analytics dashboard.
- Feedback and confidence tracking.
- Human counsellor request form.
- Deployment on Vercel and Render.

## 10.2 Optional Enhancements

- Voice-based counselling.
- Speech-to-text.
- Text-to-speech.
- Additional Indian languages.
- Advanced sentiment analysis.
- Advanced geographical analytics.
- Live counsellor chat.
- Advanced recommendation algorithms.

## 10.3 Out of Scope for Initial MVP

- Direct job placement.
- Guaranteed employment.
- Automatic admission into training institutes.
- Payment processing.
- Government scheme disbursement.
- Official certification issuance.
- Fully automated counsellor assignment across government departments.

---

# 11. Expected Outcomes

The completed MVP should demonstrate the following outcomes:

1. Students can discover suitable vocational education opportunities.
2. Parents can understand vocational career options through AI counselling.
3. Families can receive information in their preferred language.
4. Users can access career information backed by available verified data.
5. Students can understand possible qualification and career progression.
6. Families can request human counselling.
7. Administrators can monitor parental concerns and engagement.
8. The platform can demonstrate changes in family confidence following counselling.

The hackathon MVP is intended to demonstrate these capabilities, not claim measurable real-world improvements in enrolment or retention without field evaluation.

---

# 12. MVP Acceptance Criteria

The MVP will be considered functionally complete when:

- [ ] The application launches successfully.
- [ ] Users can access the main application.
- [ ] Students can submit their profiles.
- [ ] Parents can access family counselling.
- [ ] The chatbot can answer career-related questions.
- [ ] Bengali, Hindi and English text interactions work.
- [ ] Parent Convince Mode addresses common parental concerns.
- [ ] Career recommendations are generated from student profiles.
- [ ] Course information is retrieved from the database.
- [ ] Employment statistics display their source and verification status.
- [ ] Missing employment information is handled honestly.
- [ ] Career progression information can be explored.
- [ ] Users can request human counselling.
- [ ] Feedback can be submitted.
- [ ] Admins can view engagement and concern analytics.
- [ ] Private user information is protected.
- [ ] The deployed application works on desktop and mobile.

---

# 13. Project Success Metrics

The following metrics can be used to evaluate the prototype.

| Metric                 | Evaluation                                       |
| ---------------------- | ------------------------------------------------ |
| Chatbot functionality  | Successful conversational interactions           |
| Language support       | Working Bengali, Hindi and English conversations |
| Recommendation quality | Relevance to profile and eligibility             |
| Data reliability       | Availability of traceable sources                |
| Family engagement      | Student and parent participation                 |
| Counselling completion | Completed counselling sessions                   |
| Human escalation       | Successful request submission                    |
| Analytics              | Accurate dashboard calculations                  |
| Accessibility          | Usability on mobile and low-literacy interfaces  |

These are evaluation metrics for the prototype; actual improvements in enrolment or retention require real-world testing.

---

# 14. Future Enhancements

After the hackathon MVP, the platform may be extended with:

- Integration with additional government skilling databases.
- More regional Indian languages.
- Voice-first counselling.
- Live video counselling.
- Training institute discovery.
- Verified alumni experiences.
- Advanced career matching.
- Employment opportunity integration.
- Regional labour market analysis.
- Government scheme integration.
- Long-term enrolment and retention tracking.

---

# 15. Final Project Vision

SkillSaathi AI aims to bridge the information and trust gap between vocational education and Indian families.

It is not simply a course recommendation platform or a generic AI chatbot.

It is a family-oriented career decision-support platform that combines multilingual AI counselling, verified vocational education information, personalised career recommendations, and human assistance.

By making reliable career information understandable and accessible to both students and parents, SkillSaathi AI aims to encourage informed decisions and greater confidence in vocational education.

**Project Vision:**

"Empowering every student to choose a skilled future, with the confidence and support of their family."

---

**Document:** PROJECT_REQUIREMENT_DOCUMENT.md
**Version:** 1.0
**Next Document:** ARCHITECTURE.md
**Project:** SkillSaathi AI
