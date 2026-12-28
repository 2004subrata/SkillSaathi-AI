# SkillSaathi AI
## UI/UX Design System and Guidelines

**File:** `DESIGN.md`  
**Project:** SkillSaathi AI  
**Version:** 1.0  
**Status:** Initial Design Specification  
**Frontend:** React + Vite  
**Styling:** Tailwind CSS  
**Icons:** Lucide React  
**Charts:** Recharts

---

# 1. Design Vision

## 1.1 Design Philosophy

SkillSaathi AI should feel like a friendly and trustworthy career guidance platform rather than a complicated government portal or generic chatbot.

The design must communicate:

- Trust and reliability.
- Education and career growth.
- Accessibility for everyone.
- Family participation.
- Technology and innovation.
- Professionalism.
- Inclusiveness.

The interface should be understandable to students and parents with different levels of digital familiarity.

## 1.2 Design Goals

1. Create a clean and modern web application.
2. Make career counselling approachable.
3. Make information easy to understand.
4. Provide a consistent design across all pages.
5. Support regional Indian languages.
6. Work smoothly on mobile devices.
7. Maintain accessibility and readability.
8. Make verified career information easy to distinguish.
9. Provide a professional administrative dashboard.

## 1.3 Visual Identity

**Project Name:** SkillSaathi AI

**Tagline:**

"Your Skills. Your Future. Your Family's Confidence."

**Brand Personality:**

- Friendly.
- Supportive.
- Trustworthy.
- Professional.
- Encouraging.
- Inclusive.

**Visual Direction:**

A clean education-technology interface with subtle Indian contextual elements, soft backgrounds, rounded components, readable typography and clear information hierarchy.

Avoid excessive gradients, unnecessary animations, flashy colours and complicated layouts.

---

# 2. Colour System

The application will use a consistent colour palette.

The primary colours communicate trust, growth and encouragement.

## 2.1 Primary Colours

| Name | HEX | Purpose |
|---|---|---|
| Primary Navy | `#17324D` | Brand identity, important headings |
| Primary Blue | `#2457A6` | Primary buttons and links |
| Secondary Teal | `#0F766E` | Career growth and positive actions |
| Accent Amber | `#F2A541` | Highlights and attention |
| White | `#FFFFFF` | Cards and surfaces |

## 2.2 Background Colours

| Name | HEX | Purpose |
|---|---|---|
| Page Background | `#F7F9FC` | Main application background |
| Surface | `#FFFFFF` | Cards and panels |
| Secondary Surface | `#EFF4F8` | Secondary content areas |
| Muted Surface | `#E8EEF4` | Disabled and subtle areas |

## 2.3 Text Colours

| Name | HEX | Purpose |
|---|---|---|
| Primary Text | `#172B3A` | Main content |
| Secondary Text | `#526579` | Supporting text |
| Muted Text | `#718096` | Metadata and captions |
| Inverse Text | `#FFFFFF` | Text on dark backgrounds |

## 2.4 Status Colours

| Status | HEX | Purpose |
|---|---|---|
| Success | `#16845B` | Completed and verified |
| Warning | `#B7791F` | Pending and attention |
| Error | `#C0393D` | Errors and failed operations |
| Information | `#2457A6` | Informational messages |

Status colours must always be accompanied by text or an appropriate icon. Do not communicate important information through colour alone.

## 2.5 Colour Usage Rules

- Use Primary Navy for branding and important headings.
- Use Primary Blue for main actions.
- Use Secondary Teal for positive progress and supporting actions.
- Use Accent Amber sparingly.
- Use white surfaces for cards.
- Use muted backgrounds to separate sections.
- Maintain sufficient text contrast.
- Avoid using multiple bright colours in the same component.

---

# 3. Typography System

Typography must remain readable on mobile screens and across regional languages.

## 3.1 Primary Font Family

Recommended font:

**Inter**

Inter will be used for English text and general UI elements.

## 3.2 Regional Language Fonts

Use fonts that properly support the required Indian scripts.

| Language | Font |
|---|---|
| English | Inter |
| Bengali | Noto Sans Bengali |
| Hindi | Noto Sans Devanagari |
| Other Indian languages | Appropriate Noto Sans language family |

The application should use appropriate fallbacks when a preferred font is unavailable.

## 3.3 Font Stack

Recommended CSS:

```css
font-family:
  "Inter",
  "Noto Sans Bengali",
  "Noto Sans Devanagari",
  system-ui,
  sans-serif;
```

For script-specific pages, the selected language font should be prioritised over the general font.

Use properly licensed web font resources and avoid blocking application rendering while custom fonts load.

## 3.4 Typography Scale

| Element | Desktop Size | Mobile Size | Weight |
|---|---:|---:|---|
| Hero Heading | 48px | 34px | 700 |
| Page Heading | 32px | 26px | 700 |
| Section Heading | 24px | 21px | 600 |
| Card Heading | 18px | 17px | 600 |
| Body Large | 16px | 16px | 400 |
| Body Normal | 14px | 14px | 400 |
| Caption | 12px | 12px | 400 |
| Button | 14px | 14px | 600 |

These values are starting points and should be adjusted when regional-language text needs more space.

## 3.5 Typography Rules

- Maintain readable line heights.
- Avoid long paragraphs.
- Use headings to organise information.
- Do not use excessively small text.
- Avoid decorative font families.
- Use consistent font weights.
- Support regional-language line wrapping.
- Do not force English text sizing onto scripts that require different visual spacing.

Recommended line-height:

```text
Headings: 1.2–1.3
Body: 1.5–1.7
Captions: 1.4
```

---

# 4. Spacing System

Use a consistent spacing scale.

| Token | Value |
|---|---:|
| `space-1` | 4px |
| `space-2` | 8px |
| `space-3` | 12px |
| `space-4` | 16px |
| `space-5` | 20px |
| `space-6` | 24px |
| `space-8` | 32px |
| `space-10` | 40px |
| `space-12` | 48px |
| `space-16` | 64px |

## Spacing Rules

- Use consistent gaps between elements.
- Avoid cramped forms.
- Keep sufficient space between sections.
- Use larger spacing for page-level separation.
- Maintain consistent card padding.
- Allow flexible vertical spacing for regional text.

---

# 5. Border Radius, Borders and Shadows

## 5.1 Border Radius

| Component | Radius |
|---|---:|
| Buttons | 10px |
| Inputs | 10px |
| Cards | 14px |
| Large Sections | 20px |
| Modals | 16px |
| Badges | 999px |

## 5.2 Borders

Primary border:

```css
border: 1px solid #E3EAF1;
```

Use borders to separate content without making the interface visually heavy.

## 5.3 Shadows

Use subtle shadows.

Example:

```css
box-shadow:
  0 4px 16px rgba(23, 50, 77, 0.06);
```

Avoid large, dark shadows.

---

# 6. Button Design

Buttons should be easy to identify and comfortable to click.

## 6.1 Primary Button

Used for important actions.

Examples:

- Start Counselling.
- Send Message.
- Get Recommendations.
- Submit Request.

Style:

```text
Background: Primary Blue
Text: White
Radius: 10px
Font Weight: 600
Height: 44–48px
Padding: 12px 20px
```

## 6.2 Secondary Button

Used for supporting actions.

Style:

```text
Background: White
Text: Primary Navy
Border: #D7E1EA
Radius: 10px
Height: 44–48px
```

## 6.3 Outline Button

Used for less prominent actions.

Style:

```text
Background: Transparent
Text: Primary Blue
Border: Primary Blue
```

## 6.4 Destructive Button

Used for actions such as deleting or removing information.

Style:

```text
Background: Error
Text: White
```

Require confirmation for destructive actions.

## 6.5 Button Rules

- Use action-oriented labels.
- Avoid ambiguous labels.
- Provide disabled states.
- Provide loading states.
- Do not use colour alone to communicate button purpose.
- Maintain appropriate touch target sizes.

---

# 7. Form and Input Design

Forms should be short, simple and understandable.

## 7.1 Input Styles

```text
Height: 44–48px
Border: 1px solid #D7E1EA
Radius: 10px
Background: White
Padding: 12px
Font Size: 14–16px
```

## 7.2 Form Components

- Text input.
- Password input.
- Dropdown.
- Radio group.
- Checkbox.
- Textarea.
- Language selector.
- Search input.
- Date input.

## 7.3 Form Rules

- Every field must have a visible label.
- Use helpful placeholder text where useful.
- Show validation errors near the affected field.
- Clearly identify required fields.
- Avoid asking for unnecessary information.
- Provide a clear submit action.
- Preserve user inputs when safe to do so after an error.
- Group related fields together.

---

# 8. Card Design

Cards are used to organise related information.

## 8.1 General Card

```text
Background: White
Border: 1px solid #E3EAF1
Radius: 14px
Padding: 20px
Shadow: Subtle
```

## 8.2 Course Card

A course card should contain:

- Course name.
- Sector.
- NSQF level, when verified.
- Short description.
- Eligibility information.
- Possible job roles.
- View Details action.

## 8.3 Career Outcome Card

A career outcome card should contain:

- Job role.
- Placement information, when available.
- Earnings range, when available.
- Location.
- Reporting period.
- Source name.
- Verification status.

Missing information must be labelled as unavailable rather than replaced with arbitrary numbers.

## 8.4 Recommendation Card

A recommendation card should contain:

- Course name.
- Match score.
- Eligibility status.
- Why it matches.
- Career opportunities.
- Explore Course action.

The match score must not be represented as a probability of employment.

---

# 9. Navigation Design

## 9.1 Main Navbar

The main navigation should contain:

- SkillSaathi AI logo.
- Home.
- Career Explorer.
- About.
- Language Selector.
- Login / Profile.

On mobile, use a compact menu.

## 9.2 Dashboard Sidebar

The authenticated dashboard should have role-specific navigation.

### Student Navigation

- Dashboard.
- AI Counselling.
- Explore Courses.
- Recommendations.
- Career Pathways.
- My Profile.

### Parent Navigation

- Dashboard.
- Family Counselling.
- Career Explorer.
- Counsellor Support.
- Feedback.

### Counsellor Navigation

- Dashboard.
- Assigned Requests.
- Request Details.

### Admin Navigation

- Dashboard.
- Users.
- Courses.
- Training Providers.
- Career Outcomes.
- Counselling Requests.
- Analytics.

Only show navigation items that are relevant to the current user's role.

---

# 10. Landing Page Design

The landing page must communicate the purpose of SkillSaathi AI immediately.

## 10.1 Hero Section

Recommended content:

**Heading:**

"Build a Skilled Future with Confidence"

**Description:**

"Discover career opportunities, explore vocational courses and make confident career decisions together with your family."

**Primary CTA:**

"Start Career Counselling"

**Secondary CTA:**

"Explore Career Opportunities"

Include a supportive visual representing an Indian student and parent discussing career options.

## 10.2 Feature Section

Display the main platform features:

1. AI Career Counselling.
2. Parent Convince Mode.
3. Career Recommendations.
4. Verified Career Information.
5. Regional Language Support.
6. Human Counsellor Assistance.

Use simple icons and brief explanations.

## 10.3 How It Works

Display a three-step process:

1. Share your interests and educational background.
2. Explore personalised career opportunities.
3. Discuss your options with your family.

## 10.4 Trust and Transparency Section

Explain that the platform uses:

- Vocational qualification information.
- Career outcome sources.
- Regional-language counselling.
- Transparent employment information.

Do not display unverified government endorsements, certification badges or statistics.

---

# 11. Student and Parent Dashboard Design

## 11.1 Student Dashboard

The student dashboard should be encouraging and action-oriented.

Recommended sections:

### Welcome Section

Display:

"Welcome back! Let's explore your career opportunities."

### Career Profile

Display:

- Educational background.
- Interests.
- Career goals.
- Location.

### Quick Actions

- Talk to AI Counsellor.
- Explore Courses.
- View Recommendations.
- Explore Career Pathways.

### Recommended Courses

Display personalised recommendation cards.

### Recent Counselling

Display recent conversations with an option to continue.

## 11.2 Parent Dashboard

The parent dashboard should focus on clarity and confidence.

Recommended sections:

### Welcome Section

"Understand your child's career opportunities with reliable information."

### Family Counselling

Prominent action to start a family discussion.

### Common Questions

- Can vocational training lead to a job?
- What are the possible earnings?
- Can my child study further?
- What career growth is possible?

### Career Information

Show simple explanations, evidence and source references.

### Human Support

Provide an easy-to-find counsellor request option.

---

# 12. AI Chatbot Design

The chatbot is the central user interaction component.

## 12.1 Chat Interface Layout

The interface should contain:

1. Chat header.
2. Counselling mode indicator.
3. Language selector.
4. Suggested questions.
5. Message history.
6. Chat input.
7. Send button.
8. Optional microphone button.
9. Human counsellor action.

## 12.2 Message Bubbles

### User Message

```text
Background: #E8F0FB
Text: #17324D
Alignment: Right
Radius: 14px
```

### AI Message

```text
Background: #FFFFFF
Text: #172B3A
Border: #E3EAF1
Alignment: Left
Radius: 14px
```

## 12.3 AI Response Layout

Where applicable, display AI responses in sections:

- Direct answer.
- Simple explanation.
- Career opportunities.
- Available evidence.
- Source references.
- Suggested next action.

Keep responses readable and avoid unnecessary information overload.

## 12.4 Suggested Questions

Display selectable questions such as:

- Which vocational course is suitable for me?
- What jobs are available after ITI?
- Can I pursue further education?
- What are the career opportunities in electrical training?
- How can I discuss vocational education with my parents?

## 12.5 Loading and Error States

During AI generation:

- Display a typing indicator.
- Disable duplicate submissions where necessary.
- Preserve the user's message.

When generation fails:

- Display a friendly message.
- Offer retry.
- Offer human counselling.

Do not display fabricated responses during loading or failure states.

## 12.6 Evidence Presentation

When the AI provides employment statistics, use a clearly separated source section.

Display:

- Source title.
- Publisher.
- Location.
- Reporting period.
- Verification status.

Use a neutral verified-data label, not an exaggerated promotional badge.

---

# 13. Career Explorer Design

The Career Explorer should help students compare vocational opportunities.

## 13.1 Layout

Recommended sections:

- Search bar.
- Sector filters.
- Trade filters.
- Location filters.
- NSQF level filter.
- Course cards.
- Course detail panel.

## 13.2 Course Detail Page

Display:

1. Course overview.
2. Qualification information.
3. Eligibility.
4. Duration.
5. Skills covered.
6. Possible job roles.
7. Training providers.
8. Career progression.
9. Available outcome information.

Qualification details should display their source or verification status.

## 13.3 Recommendation Presentation

Display a simple explanation of why the course matches the student's interests.

Avoid overwhelming users with complicated technical scoring.

---

# 14. Admin Dashboard Design

The administrator interface should prioritise readability and data analysis.

## 14.1 Dashboard Layout

Recommended components:

- Summary metric cards.
- Parental concern chart.
- Sentiment distribution.
- Confidence change chart.
- Location-wise engagement.
- Popular course interests.
- Counsellor request summary.

## 14.2 Statistics Cards

Examples:

- Total Users.
- Counselling Sessions.
- Parent Participation.
- Pending Counsellor Requests.

Use consistent card dimensions and typography.

## 14.3 Chart Design

Use Recharts.

Recommended chart types:

| Data | Chart |
|---|---|
| Parental concerns | Bar chart |
| Sentiment distribution | Donut or pie chart |
| Course popularity | Horizontal bar chart |
| Confidence changes | Line or comparison chart |
| Location engagement | Bar chart |

Chart requirements:

- Clear titles.
- Readable labels.
- Helpful tooltips.
- Appropriate legends.
- Consistent axis formatting.
- Responsive sizing.
- Empty-data states.

Do not use misleading axis ranges or hide missing data.

Mark illustrative demo data clearly.

## 14.4 Admin Colour Usage

Use:

- Navy for primary dashboard sections.
- Blue for neutral metrics.
- Teal for positive trends.
- Amber for pending items.
- Red for errors and critical issues.

Avoid using a different colour for every individual data point without a reason.

---

# 15. Iconography

Use Lucide React throughout the application.

Recommended icons:

| Feature | Icon |
|---|---|
| Dashboard | `LayoutDashboard` |
| Student | `GraduationCap` |
| Parent | `Users` |
| AI Counsellor | `MessageCircle` |
| Career Explorer | `Compass` |
| Course | `BookOpen` |
| Recommendation | `Lightbulb` |
| Career Growth | `TrendingUp` |
| Language | `Languages` |
| Voice | `Mic` |
| Counsellor | `Headset` |
| Analytics | `ChartNoAxesCombined` |
| Profile | `UserRound` |
| Settings | `Settings` |
| Verified Information | `ShieldCheck` |
| Help | `CircleHelp` |

## Icon Rules

- Use Lucide React only for application icons.
- Maintain consistent icon sizing.
- Use icons alongside text for important actions.
- Avoid using unrelated decorative icons.
- Provide accessible labels for icon-only buttons.

---

# 16. Responsive Design

The application must be mobile-first.

## 16.1 Breakpoints

Use Tailwind-compatible responsive breakpoints.

| Device | Width |
|---|---|
| Small Mobile | Below 640px |
| Tablet | 640px–1023px |
| Desktop | 1024px–1279px |
| Large Desktop | 1280px and above |

## 16.2 Mobile Rules

- Use compact navigation.
- Display cards in one column.
- Keep buttons easy to tap.
- Avoid horizontal overflow.
- Use full-width inputs where appropriate.
- Keep the chat interface usable on small screens.
- Use collapsible sidebar navigation.
- Avoid dense dashboard tables.

## 16.3 Tablet Rules

- Use two-column layouts when appropriate.
- Keep navigation accessible.
- Adjust dashboard cards.
- Maintain readable charts.

## 16.4 Desktop Rules

- Use sidebar navigation for dashboards.
- Use multi-column cards.
- Display charts in balanced grid layouts.
- Maintain readable maximum content widths.

---

# 17. Accessibility Rules

The platform should follow WCAG 2.2 AA as its accessibility target.

## 17.1 Colour Contrast

- Maintain sufficient text-to-background contrast.
- Check primary button contrast.
- Do not use low-contrast muted text for essential information.
- Do not communicate status using colour alone.

## 17.2 Keyboard Navigation

- All interactive elements must be keyboard accessible.
- Provide visible focus states.
- Maintain logical tab order.
- Support keyboard form submission.
- Ensure modals can be navigated accessibly.

## 17.3 Screen Readers

- Use semantic HTML.
- Provide accessible names for controls.
- Label form fields.
- Add meaningful alternative text to images.
- Announce important form errors and chat updates where appropriate.

## 17.4 Low Digital Literacy

- Use short instructions.
- Use familiar words.
- Avoid complicated menu structures.
- Provide guided onboarding.
- Use clear visual actions.
- Avoid asking for information that is not required.

---

# 18. Animation and Interaction Rules

Animations should be subtle and purposeful.

Allowed:

- Button hover transitions.
- Card hover feedback.
- Modal transitions.
- Chat message appearance.
- Loading indicators.
- Navigation transitions.

Avoid:

- Excessive bouncing.
- Continuous decorative motion.
- Full-screen animated backgrounds.
- Long transitions.
- Animations that interfere with reading.

Recommended transition duration:

```text
150ms–250ms
```

Respect reduced-motion preferences.

---

# 19. Design Tokens and CSS Variables

Use shared design variables to maintain consistency.

Recommended global CSS:

```css
:root {
  /* Brand */
  --color-primary: #2457A6;
  --color-navy: #17324D;
  --color-teal: #0F766E;
  --color-accent: #F2A541;

  /* Backgrounds */
  --color-background: #F7F9FC;
  --color-surface: #FFFFFF;
  --color-surface-secondary: #EFF4F8;

  /* Text */
  --color-text-primary: #172B3A;
  --color-text-secondary: #526579;
  --color-text-muted: #718096;

  /* Status */
  --color-success: #16845B;
  --color-warning: #B7791F;
  --color-error: #C0393D;
  --color-info: #2457A6;

  /* Borders */
  --color-border: #E3EAF1;

  /* Radius */
  --radius-button: 10px;
  --radius-card: 14px;
  --radius-panel: 20px;

  /* Typography */
  --font-primary:
    "Inter",
    "Noto Sans Bengali",
    "Noto Sans Devanagari",
    system-ui,
    sans-serif;
}
```

Map these tokens into Tailwind CSS so that components use consistent design values rather than repeated hardcoded colours.

---

# 20. Component Design Standards

The frontend should use reusable design components.

Recommended structure:

```text
components/
├── common/
│   ├── Button.jsx
│   ├── Input.jsx
│   ├── Select.jsx
│   ├── Badge.jsx
│   ├── Card.jsx
│   ├── Modal.jsx
│   ├── Loader.jsx
│   └── EmptyState.jsx
│
├── layout/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── Sidebar.jsx
│   └── DashboardLayout.jsx
│
├── chat/
│   ├── ChatWindow.jsx
│   ├── ChatMessage.jsx
│   ├── ChatInput.jsx
│   ├── SuggestedQuestions.jsx
│   └── EvidenceCard.jsx
│
├── career/
│   ├── CourseCard.jsx
│   ├── RecommendationCard.jsx
│   ├── OutcomeCard.jsx
│   └── CareerPathwayCard.jsx
│
└── admin/
    ├── StatsCard.jsx
    ├── ConcernChart.jsx
    ├── SentimentChart.jsx
    └── EngagementChart.jsx
```

## Component Rules

- Reuse components wherever possible.
- Avoid duplicated styles.
- Use consistent props.
- Provide sensible default states.
- Support responsive layouts.
- Avoid components with unrelated responsibilities.
- Follow accessible HTML patterns.

---

# 21. Image and Illustration Guidelines

Use visuals that communicate vocational education and family participation.

Suitable subjects include:

- Students attending technical training.
- Parents discussing career decisions.
- Vocational training workshops.
- Computer laboratories.
- Electrical and electronics training.
- Professional career opportunities.
- Counselling sessions.

## Image Rules

- Use high-quality images.
- Prefer authentic and relatable Indian contexts.
- Avoid stereotypical or misleading representations.
- Use consistent image treatments.
- Optimise file sizes.
- Add appropriate alternative text.
- Do not use decorative visuals where they distract from information.

Use illustrations sparingly. Important career information should remain text-based and accessible.

---

# 22. Language-Specific Design Rules

SkillSaathi AI must support multiple Indian scripts.

## 22.1 Supported Initial Languages

- English.
- Bengali.
- Hindi.

## 22.2 Regional Typography

- Verify correct Bengali glyph rendering.
- Verify Devanagari rendering.
- Allow text containers to grow naturally.
- Avoid fixed heights for multilingual text cards.
- Support wrapping in headings and buttons.
- Test long translations.
- Preserve proper text direction and character encoding.

## 22.3 Translation Rules

- Do not translate official qualification names incorrectly.
- Preserve important technical terms where necessary.
- Provide simple explanations for technical vocabulary.
- Maintain consistent terminology across the application.
- Avoid hardcoding interface text directly into components.

## 22.4 Language Selector

The language selector should be clearly visible.

Display language names in familiar form:

```text
English
বাংলা
हिन्दी
```

The selected language should be saved in the user's preference.

---

# 23. Design Do's and Don'ts

## Do

- Use consistent spacing.
- Use readable typography.
- Maintain a clear visual hierarchy.
- Keep forms simple.
- Make primary actions obvious.
- Use accessible colour contrast.
- Design for mobile screens first.
- Use reusable components.
- Keep admin dashboards organised.
- Provide clear source information.
- Maintain proper regional-language rendering.

## Don't

- Use too many colours.
- Overuse gradients.
- Use very small text.
- Use excessive animations.
- Create complex navigation.
- Overload the dashboard.
- Use decorative elements that reduce readability.
- Hardcode inconsistent styles.
- Display unsupported employment statistics.
- Use colour as the only indicator of verification.
- Make the platform look like a generic chatbot.

---

# 24. Final Design Vision

SkillSaathi AI should provide a modern and welcoming digital experience.

Its visual identity combines professional navy and blue tones with teal accents and warm amber highlights.

The typography system supports English, Bengali and Hindi.

The interface prioritises simplicity, accessibility, responsive layouts and clear information presentation.

The design should help students explore career opportunities, help parents understand vocational education, and help administrators interpret programme engagement.

Every interface element should reinforce the central purpose of SkillSaathi AI:

**Making vocational career decisions easier, clearer and more trustworthy for Indian families.**

---

**Document:** `DESIGN.md`  
**Version:** 1.0  
**Project:** SkillSaathi AI  
**Next Document:** `MEMORY.md`