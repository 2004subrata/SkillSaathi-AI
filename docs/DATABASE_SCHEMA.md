# SkillSaathi AI
## Database Schema Document

**File:** `DATABASE_SCHEMA.md`  
**Project:** SkillSaathi AI  
**Version:** 1.0  
**Status:** Initial Database Specification  
**Database:** MongoDB Atlas  
**ODM:** Mongoose  
**Backend:** Node.js + Express.js

---

# 1. Introduction

## 1.1 Purpose

This document defines the database structure of SkillSaathi AI.

It explains:

- How application data is stored.
- Which MongoDB collections are required.
- What fields each collection contains.
- How collections are connected.
- Which fields are embedded and which use references.
- How career outcome information is verified.
- How sample data is represented.
- Which database indexes are required.
- How database operations should be handled securely.

This document will act as the reference for implementing Mongoose models.

## 1.2 Database Selection

The project will use **MongoDB Atlas**, a cloud-hosted NoSQL document database.

Mongoose will be used as the Object Data Modeling (ODM) library for Node.js.

### Why MongoDB?

- Flexible document structure.
- Easy integration with Node.js and Express.
- Suitable for storing conversational data.
- Supports embedded documents and references.
- Supports aggregation pipelines for analytics.
- Supports indexing for efficient queries.
- Easy cloud deployment through MongoDB Atlas.

---

# 2. Database Design Principles

The database should follow these principles:

1. Use separate collections for independent entities.
2. Use ObjectId references to connect related documents.
3. Embed small data objects that are usually accessed together.
4. Avoid unnecessary duplication of large documents.
5. Store timestamps for important records.
6. Use enums for fixed-value fields.
7. Validate important fields through Mongoose.
8. Use indexes for frequently searched fields.
9. Store career outcome source information.
10. Never store passwords in plain text.
11. Do not expose private user information through public API responses.
12. Do not store unnecessary personal information.

## 2.1 Database Naming Convention

Database name:

```text
skillsaathi_ai
```

Collection names:

```text
users
profiles
courses
trainingproviders
courseofferings
careeroutcomes
datasources
conversations
messages
counsellorrequests
feedback
```

Model names will use PascalCase singular naming.

Examples:

| Mongoose Model | MongoDB Collection |
|---|---|
| User | users |
| Profile | profiles |
| Course | courses |
| TrainingProvider | trainingproviders |
| CourseOffering | courseofferings |
| CareerOutcome | careeroutcomes |
| DataSource | datasources |
| Conversation | conversations |
| Message | messages |
| CounsellorRequest | counsellorrequests |
| Feedback | feedback |

Explicit collection names should be specified in Mongoose schemas to avoid accidental naming differences.

---

# 3. Database Collections Overview

The application will use eleven primary collections.

| No. | Collection | Purpose |
|---|---|---|
| 1 | `users` | Authentication and user roles |
| 2 | `profiles` | Student and family information |
| 3 | `courses` | Vocational course information |
| 4 | `trainingproviders` | Training institute information |
| 5 | `courseofferings` | Courses available at specific providers |
| 6 | `careeroutcomes` | Placement and earnings information |
| 7 | `datasources` | Sources and verification details |
| 8 | `conversations` | AI counselling sessions |
| 9 | `messages` | Individual chat messages |
| 10 | `counsellorrequests` | Human counselling requests |
| 11 | `feedback` | User feedback and confidence tracking |

These collections are designed to support the initial hackathon MVP while keeping the database extensible.

---

# 4. Collection 1: Users

## 4.1 Purpose

The `users` collection stores authentication-related information and application roles.

Every registered student, parent, counsellor or administrator will have one user document.

## 4.2 Schema

| Field | Type | Required | Description |
|---|---|---|---|
| `_id` | ObjectId | Yes | Unique user ID |
| `name` | String | Yes | User's display name |
| `email` | String | Conditional | Login email |
| `phone` | String | Conditional | Phone number |
| `passwordHash` | String | Conditional | Hashed password |
| `role` | String | Yes | User role |
| `status` | String | Yes | Account status |
| `preferredLanguage` | String | Yes | Preferred language |
| `emailVerified` | Boolean | No | Email verification status |
| `createdAt` | Date | Yes | Account creation date |
| `updatedAt` | Date | Yes | Last update date |

### Allowed Roles

```text
student
parent
counsellor
admin
```

### Allowed Statuses

```text
active
inactive
suspended
```

### Language Codes

```text
en - English
bn - Bengali
hi - Hindi
or - Odia
ta - Tamil
te - Telugu
mr - Marathi
gu - Gujarati
```

Additional language codes can be added later.

## 4.3 Sample Document

```json
{
  "_id": "65f100000000000000000001",
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "phone": null,
  "passwordHash": "$2b$12$exampleHashValue",
  "role": "student",
  "status": "active",
  "preferredLanguage": "bn",
  "emailVerified": false,
  "createdAt": "2026-12-01T10:00:00.000Z",
  "updatedAt": "2026-12-01T10:00:00.000Z"
}
```

The password hash above is an illustrative placeholder, not a usable password hash.

## 4.4 Relationships

- One User has one Profile.
- One User can participate in multiple Conversations.
- One User can submit multiple Feedback records.
- One User can submit multiple Counsellor Requests.
- Counsellors can be assigned multiple Counsellor Requests.

**Relationship:** One-to-One with Profile; One-to-Many with other user-related records.

---

# 5. Collection 2: Profiles

## 5.1 Purpose

The `profiles` collection stores additional information required to personalise career counselling.

Authentication details remain in the `users` collection.

Profile information will differ depending on the user's role.

## 5.2 Schema

| Field | Type | Required | Description |
|---|---|---|---|
| `_id` | ObjectId | Yes | Unique profile ID |
| `userId` | ObjectId | Yes | Reference to User |
| `education` | Object | Conditional | Educational background |
| `location` | Object | Conditional | State, district and city |
| `interests` | Array | No | Career interests |
| `careerGoals` | Array | No | Career aspirations |
| `incomeBracket` | String | No | Optional household income range |
| `workPreference` | Array | No | Preferred work environments |
| `preferredLanguage` | String | Yes | Counselling language |
| `createdAt` | Date | Yes | Creation date |
| `updatedAt` | Date | Yes | Update date |

### Education Object

```json
{
  "qualification": "12th",
  "stream": "Science",
  "completionYear": 2026
}
```

### Location Object

```json
{
  "state": "West Bengal",
  "district": "Bardhaman",
  "city": "Bardhaman",
  "pincode": "713101"
}
```

### Allowed Income Brackets

```text
below_1_lakh
1_to_3_lakh
3_to_5_lakh
5_to_8_lakh
above_8_lakh
prefer_not_to_say
```

These are optional broad categories for personalisation, not verified financial information.

## 5.3 Sample Document

```json
{
  "_id": "65f200000000000000000001",
  "userId": "65f100000000000000000001",
  "education": {
    "qualification": "12th",
    "stream": "Science",
    "completionYear": 2026
  },
  "location": {
    "state": "West Bengal",
    "district": "Bardhaman",
    "city": "Bardhaman"
  },
  "interests": [
    "Electrical",
    "Computer Technology"
  ],
  "careerGoals": [
    "Technical Employment",
    "Skill Development"
  ],
  "incomeBracket": "1_to_3_lakh",
  "workPreference": [
    "Technical Work",
    "Practical Training"
  ],
  "preferredLanguage": "bn",
  "createdAt": "2026-12-01T10:10:00.000Z",
  "updatedAt": "2026-12-01T10:10:00.000Z"
}
```

## 5.4 Relationships

```text
users._id
    |
    | 1:1
    |
profiles.userId
```

Each user should have at most one primary profile.

Create a unique index on `userId`.

Parent profiles should not automatically be assumed to belong to a specific student. Family associations should be established through explicit participation in a counselling session or a future family-link feature.

---

# 6. Collection 3: Courses

## 6.1 Purpose

The `courses` collection stores vocational education and qualification information.

It is the central source for course exploration and recommendation.

## 6.2 Schema

| Field | Type | Required | Description |
|---|---|---|---|
| `_id` | ObjectId | Yes | Unique course ID |
| `qualificationCode` | String | No | Official qualification code |
| `name` | String | Yes | Course name |
| `sector` | String | Yes | Sector |
| `trade` | String | Yes | Vocational trade |
| `nsqfLevel` | Number | Conditional | NSQF level |
| `duration` | Object | No | Course duration |
| `eligibility` | Object | Yes | Entry requirements |
| `skills` | Array | No | Skills covered |
| `jobRoles` | Array | No | Associated job roles |
| `progressionPaths` | Array | No | Possible progression |
| `description` | String | Yes | Course description |
| `languages` | Array | No | Available instructional languages |
| `status` | String | Yes | Course availability status |
| `createdAt` | Date | Yes | Creation date |
| `updatedAt` | Date | Yes | Update date |

### Duration Object

```json
{
  "value": 2,
  "unit": "years"
}
```

### Eligibility Object

```json
{
  "minimumQualification": "10th",
  "minimumAge": null,
  "requirements": [
    "Must meet the official admission criteria"
  ]
}
```

Eligibility rules must come from the relevant qualification or training provider information. The above is only a schema example.

### Progression Paths

```json
[
  {
    "title": "Advanced Technical Training",
    "description": "Further skill development in the relevant trade",
    "qualificationCode": null
  }
]
```

Progression paths should be displayed as possible pathways only when supported by the relevant qualification and admission rules.

## 6.3 Sample Document

```json
{
  "_id": "65f300000000000000000001",
  "qualificationCode": null,
  "name": "Electrician",
  "sector": "Electrical",
  "trade": "Electrician",
  "nsqfLevel": 4,
  "duration": {
    "value": 2,
    "unit": "years"
  },
  "eligibility": {
    "minimumQualification": "10th",
    "minimumAge": null,
    "requirements": [
      "Subject to the applicable qualification and admission rules"
    ]
  },
  "skills": [
    "Electrical Installation",
    "Electrical Maintenance",
    "Electrical Safety"
  ],
  "jobRoles": [
    "Electrician",
    "Maintenance Technician",
    "Electrical Assistant"
  ],
  "progressionPaths": [
    {
      "title": "Advanced Electrical Training",
      "description": "Further specialised technical education",
      "qualificationCode": null
    }
  ],
  "description": "Training in electrical installation, maintenance and safety.",
  "languages": [
    "en",
    "bn",
    "hi"
  ],
  "status": "active",
  "createdAt": "2026-12-01T11:00:00.000Z",
  "updatedAt": "2026-12-01T11:00:00.000Z"
}
```

The sample course is illustrative. Its NSQF level, duration, qualification code and eligibility must be checked against the relevant official qualification record before being published as verified information.

## 6.4 Relationships

- One Course can have multiple Course Offerings.
- One Course can have multiple Career Outcomes.
- One Course can be recommended to multiple Students.

---

# 7. Collection 4: Training Providers

## 7.1 Purpose

The `trainingproviders` collection stores information about vocational training institutes and providers.

This makes it possible to retrieve information about specific providers and their training locations.

## 7.2 Schema

| Field | Type | Required | Description |
|---|---|---|---|
| `_id` | ObjectId | Yes | Provider ID |
| `providerCode` | String | No | Official provider identifier |
| `name` | String | Yes | Institute name |
| `providerType` | String | Yes | Provider category |
| `address` | Object | Yes | Provider location |
| `contact` | Object | No | Public contact details |
| `website` | String | No | Official website |
| `recognitionDetails` | Object | No | Recognition information |
| `status` | String | Yes | Provider status |
| `createdAt` | Date | Yes | Creation date |
| `updatedAt` | Date | Yes | Update date |

### Provider Types

```text
government
private
industrial
other
```

### Address Object

```json
{
  "state": "West Bengal",
  "district": "Bardhaman",
  "city": "Bardhaman",
  "pincode": "713101",
  "fullAddress": "Example Training Institute Address"
}
```

### Recognition Details

```json
{
  "authority": "Relevant Recognition Authority",
  "referenceNumber": null,
  "verificationStatus": "pending"
}
```

## 7.3 Sample Document

```json
{
  "_id": "65f400000000000000000001",
  "providerCode": null,
  "name": "Example Industrial Training Institute",
  "providerType": "government",
  "address": {
    "state": "West Bengal",
    "district": "Bardhaman",
    "city": "Bardhaman",
    "pincode": "713101",
    "fullAddress": "Example Training Institute Address"
  },
  "contact": {
    "email": null,
    "phone": null
  },
  "website": null,
  "recognitionDetails": {
    "authority": null,
    "referenceNumber": null,
    "verificationStatus": "pending"
  },
  "status": "active",
  "createdAt": "2026-12-01T11:10:00.000Z",
  "updatedAt": "2026-12-01T11:10:00.000Z"
}
```

All institute names and details used in actual recommendations must be verified. This sample does not represent an endorsement or a claim about a real institute.

---

# 8. Collection 5: Course Offerings

## 8.1 Purpose

The `courseofferings` collection connects courses with training providers.

A course describes a vocational qualification or training programme.

A course offering describes where and when that course is available.

This separation allows the same course to be offered by multiple providers.

## 8.2 Schema

| Field | Type | Required | Description |
|---|---|---|---|
| `_id` | ObjectId | Yes | Offering ID |
| `courseId` | ObjectId | Yes | Reference to Course |
| `providerId` | ObjectId | Yes | Reference to TrainingProvider |
| `location` | Object | Yes | Training location |
| `batchDetails` | Object | No | Training batch information |
| `fee` | Object | No | Published course fee |
| `availabilityStatus` | String | Yes | Availability |
| `eligibilityOverride` | Object | No | Provider-specific additional requirements |
| `sourceId` | ObjectId | No | Reference to DataSource |
| `createdAt` | Date | Yes | Creation date |
| `updatedAt` | Date | Yes | Update date |

### Availability Statuses

```text
available
upcoming
closed
inactive
```

### Fee Object

```json
{
  "amount": null,
  "currency": "INR",
  "feeType": "not_available"
}
```

Do not assume that a course is free when fee information is missing.

## 8.3 Sample Document

```json
{
  "_id": "65f500000000000000000001",
  "courseId": "65f300000000000000000001",
  "providerId": "65f400000000000000000001",
  "location": {
    "state": "West Bengal",
    "district": "Bardhaman",
    "city": "Bardhaman"
  },
  "batchDetails": {
    "batchName": "Example 2027 Batch",
    "startDate": null,
    "endDate": null
  },
  "fee": {
    "amount": null,
    "currency": "INR",
    "feeType": "not_available"
  },
  "availabilityStatus": "upcoming",
  "eligibilityOverride": {
    "additionalRequirements": []
  },
  "sourceId": null,
  "createdAt": "2026-12-01T11:20:00.000Z",
  "updatedAt": "2026-12-01T11:20:00.000Z"
}
```

The sample is illustrative, not a confirmed course availability listing.

## 8.4 Relationships

```text
courses._id
    |
    | 1:N
    |
courseofferings.courseId

trainingproviders._id
    |
    | 1:N
    |
courseofferings.providerId
```

---

# 9. Collection 6: Career Outcomes

## 9.1 Purpose

The `careeroutcomes` collection stores employment outcome information associated with a specific course and training provider.

This collection is critical to SkillSaathi AI because its AI counsellor must use credible employment evidence.

## 9.2 Schema

| Field | Type | Required | Description |
|---|---|---|---|
| `_id` | ObjectId | Yes | Outcome ID |
| `courseId` | ObjectId | Yes | Reference to Course |
| `providerId` | ObjectId | Conditional | Reference to TrainingProvider |
| `jobRole` | String | Yes | Related employment role |
| `location` | Object | Yes | Geography |
| `reportingPeriod` | Object | Yes | Data reporting period |
| `placement` | Object | No | Placement information |
| `earnings` | Object | No | Earnings information |
| `sampleSize` | Number | No | Number of learners represented |
| `methodology` | String | No | Measurement methodology |
| `sourceId` | ObjectId | Yes | Reference to DataSource |
| `verificationStatus` | String | Yes | Verification state |
| `verifiedBy` | ObjectId | No | Admin who verified the record |
| `verifiedAt` | Date | No | Verification date |
| `createdAt` | Date | Yes | Creation date |
| `updatedAt` | Date | Yes | Update date |

### Verification Statuses

```text
pending
verified
estimated
rejected
```

Only records with `verificationStatus: "verified"` should be presented as verified outcomes.

Estimated records must be labelled clearly as estimates and must not be mixed with verified outcome statistics.

### Reporting Period

```json
{
  "start": "2025-04-01T00:00:00.000Z",
  "end": "2026-03-31T23:59:59.000Z"
}
```

### Placement Object

```json
{
  "enrolledCount": 100,
  "placedCount": 65,
  "placementRate": 65,
  "definition": "Defined placement outcome within the reported cohort"
}
```

Placement rate should be calculated using the source's actual denominator and placement definition:

```text
Placement Rate = (Placed Learners / Eligible Learners) × 100
```

Do not assume the denominator is always total enrolment if the reporting source uses a different definition.

### Earnings Object

```json
{
  "minimum": 12000,
  "maximum": 20000,
  "currency": "INR",
  "frequency": "monthly",
  "statisticType": "reported_range",
  "populationDescription": "Learners represented by the source report"
}
```

### Sample Document

```json
{
  "_id": "65f600000000000000000001",
  "courseId": "65f300000000000000000001",
  "providerId": "65f400000000000000000001",
  "jobRole": "Electrician",
  "location": {
    "state": "West Bengal",
    "district": "Bardhaman"
  },
  "reportingPeriod": {
    "start": "2025-04-01T00:00:00.000Z",
    "end": "2026-03-31T23:59:59.000Z"
  },
  "placement": {
    "enrolledCount": null,
    "placedCount": null,
    "placementRate": null,
    "definition": null
  },
  "earnings": {
    "minimum": null,
    "maximum": null,
    "currency": "INR",
    "frequency": "monthly",
    "statisticType": "unavailable",
    "populationDescription": null
  },
  "sampleSize": null,
  "methodology": null,
  "sourceId": "65f700000000000000000001",
  "verificationStatus": "pending",
  "verifiedBy": null,
  "verifiedAt": null,
  "createdAt": "2026-12-01T11:30:00.000Z",
  "updatedAt": "2026-12-01T11:30:00.000Z"
}
```

This example intentionally contains no fabricated placement or salary figures.

## 9.3 Important Data Rules

- Every published outcome must have a traceable source.
- Provider-specific outcomes must reference the correct provider.
- Reporting periods must be visible.
- Salary frequency must be specified.
- Average, median and reported range must not be treated as interchangeable.
- Placement rates must include the relevant denominator and methodology.
- Unverified information must never be presented as verified.
- Missing data must remain unavailable rather than being replaced with guessed values.

## 9.4 Relationships

```text
courses._id
    |
    | 1:N
    |
careeroutcomes.courseId

trainingproviders._id
    |
    | 1:N
    |
careeroutcomes.providerId

datasources._id
    |
    | 1:N
    |
careeroutcomes.sourceId
```

---

# 10. Collection 7: Data Sources

## 10.1 Purpose

The `datasources` collection stores the origin and verification information for vocational education and employment data.

It helps the platform establish the credibility and traceability of its information.

## 10.2 Schema

| Field | Type | Required | Description |
|---|---|---|---|
| `_id` | ObjectId | Yes | Source ID |
| `title` | String | Yes | Source title |
| `publisher` | String | Yes | Publishing organisation |
| `sourceType` | String | Yes | Source category |
| `sourceUrl` | String | No | Original URL |
| `publishedAt` | Date | No | Publication date |
| `accessedAt` | Date | Yes | Date accessed |
| `reportingPeriod` | Object | No | Report data period |
| `methodology` | String | No | Source methodology |
| `verificationStatus` | String | Yes | Verification status |
| `verifiedBy` | ObjectId | No | Admin reference |
| `verifiedAt` | Date | No | Verification date |
| `notes` | String | No | Additional notes |

### Source Types

```text
official_government
training_provider_report
official_qualification
survey
research_report
other
```

## 10.3 Sample Document

```json
{
  "_id": "65f700000000000000000001",
  "title": "Example Vocational Training Outcome Report",
  "publisher": "Example Government Department",
  "sourceType": "official_government",
  "sourceUrl": null,
  "publishedAt": null,
  "accessedAt": "2026-12-01T11:25:00.000Z",
  "reportingPeriod": {
    "start": null,
    "end": null
  },
  "methodology": null,
  "verificationStatus": "pending",
  "verifiedBy": null,
  "verifiedAt": null,
  "notes": "Illustrative placeholder for a source record."
}
```

Actual source records must contain real publisher and source information.

## 10.4 Relationships

One DataSource can be referenced by multiple CareerOutcome records and CourseOffering records.

---

# 11. Collection 8: Conversations

## 11.1 Purpose

The `conversations` collection stores AI counselling sessions.

A conversation can involve a student, parent or family.

The conversation metadata is stored separately from individual messages.

## 11.2 Schema

| Field | Type | Required | Description |
|---|---|---|---|
| `_id` | ObjectId | Yes | Conversation ID |
| `createdBy` | ObjectId | Yes | User who started session |
| `participants` | Array | Yes | Participating users |
| `learnerProfileId` | ObjectId | No | Student profile reference |
| `mode` | String | Yes | Counselling mode |
| `language` | String | Yes | Conversation language |
| `concernCategories` | Array | No | Identified parental concerns |
| `status` | String | Yes | Session status |
| `startedAt` | Date | Yes | Session creation |
| `lastMessageAt` | Date | No | Latest message timestamp |
| `createdAt` | Date | Yes | Creation date |
| `updatedAt` | Date | Yes | Update date |

### Conversation Modes

```text
student
parent
family
```

### Conversation Statuses

```text
active
completed
archived
```

### Participant Object

```json
{
  "userId": "65f100000000000000000001",
  "role": "student"
}
```

## 11.3 Sample Document

```json
{
  "_id": "65f800000000000000000001",
  "createdBy": "65f100000000000000000001",
  "participants": [
    {
      "userId": "65f100000000000000000001",
      "role": "student"
    }
  ],
  "learnerProfileId": "65f200000000000000000001",
  "mode": "family",
  "language": "bn",
  "concernCategories": [
    "income_potential",
    "job_security"
  ],
  "status": "active",
  "startedAt": "2026-12-01T12:00:00.000Z",
  "lastMessageAt": "2026-12-01T12:05:00.000Z",
  "createdAt": "2026-12-01T12:00:00.000Z",
  "updatedAt": "2026-12-01T12:05:00.000Z"
}
```

## 11.4 Relationships

- One User can create multiple Conversations.
- One Conversation can contain multiple Participants.
- One Conversation can contain multiple Messages.
- One Conversation can have associated Feedback records.
- A Conversation may be associated with a student's Profile.

Participants should be explicitly authorised before gaining access to a family conversation.

---

# 12. Collection 9: Messages

## 12.1 Purpose

The `messages` collection stores individual messages exchanged during AI counselling sessions.

Separating messages from conversations allows efficient pagination and retrieval of chat history.

## 12.2 Schema

| Field | Type | Required | Description |
|---|---|---|---|
| `_id` | ObjectId | Yes | Message ID |
| `conversationId` | ObjectId | Yes | Reference to Conversation |
| `sender` | String | Yes | Message sender type |
| `senderUserId` | ObjectId | No | User reference |
| `content` | String | Yes | Message text |
| `language` | String | Yes | Message language |
| `concernCategory` | String | No | Classified concern |
| `sentimentLabel` | String | No | Optional sentiment category |
| `evidence` | Array | No | Referenced evidence records |
| `createdAt` | Date | Yes | Message creation date |

### Sender Types

```text
user
assistant
system
```

### Sentiment Labels

```text
positive
neutral
concerned
unknown
```

Sentiment is optional and should not be treated as a verified statement of a person's beliefs.

### Evidence Object

```json
{
  "sourceId": "65f700000000000000000001",
  "outcomeId": "65f600000000000000000001",
  "courseId": "65f300000000000000000001"
}
```

## 12.3 Sample Document

```json
{
  "_id": "65f900000000000000000001",
  "conversationId": "65f800000000000000000001",
  "sender": "user",
  "senderUserId": "65f100000000000000000001",
  "content": "ITI korle ki bhalo chakri pawa jay?",
  "language": "bn",
  "concernCategory": "job_security",
  "sentimentLabel": "concerned",
  "evidence": [],
  "createdAt": "2026-12-01T12:05:00.000Z"
}
```

## 12.4 Message Retrieval

Messages should be retrieved using:

```text
conversationId
```

Sort them using:

```text
createdAt: ascending
```

For larger conversations, implement pagination using timestamp and ObjectId cursors.

Never expose internal AI prompts, private system instructions, API keys, or model reasoning traces as user-visible message content.

---

# 13. Collection 10: Counsellor Requests

## 13.1 Purpose

The `counsellorrequests` collection stores requests from families who need human assistance.

It connects the AI counselling system with human counsellors.

## 13.2 Schema

| Field | Type | Required | Description |
|---|---|---|---|
| `_id` | ObjectId | Yes | Request ID |
| `requesterUserId` | ObjectId | Yes | Requesting user |
| `conversationId` | ObjectId | No | Related conversation |
| `concernCategory` | String | Yes | Main concern |
| `description` | String | Yes | User's explanation |
| `preferredContactMethod` | String | Yes | Contact method |
| `contactDetails` | Object | Conditional | Consent-based contact details |
| `consentToContact` | Boolean | Yes | Contact consent |
| `assignedCounsellorId` | ObjectId | No | Assigned counsellor |
| `status` | String | Yes | Request status |
| `createdAt` | Date | Yes | Request creation |
| `updatedAt` | Date | Yes | Last update |

### Request Statuses

```text
pending
assigned
in_progress
resolved
cancelled
```

### Contact Methods

```text
phone
email
```

## 13.3 Sample Document

```json
{
  "_id": "65fa00000000000000000001",
  "requesterUserId": "65f100000000000000000001",
  "conversationId": "65f800000000000000000001",
  "concernCategory": "job_security",
  "description": "The family would like to discuss employment opportunities after vocational training.",
  "preferredContactMethod": "phone",
  "contactDetails": {
    "phone": null,
    "email": "rahul@example.com"
  },
  "consentToContact": true,
  "assignedCounsellorId": null,
  "status": "pending",
  "createdAt": "2026-12-01T12:10:00.000Z",
  "updatedAt": "2026-12-01T12:10:00.000Z"
}
```

## 13.4 Relationships

- One User can submit multiple Counsellor Requests.
- One Counsellor can handle multiple requests.
- One Conversation can be associated with a Counsellor Request.

Contact details should only be stored when necessary and when the user has consented to the selected contact method.

---

# 14. Collection 11: Feedback

## 14.1 Purpose

The `feedback` collection stores user feedback and measures changes in confidence before and after counselling.

This information is used by the administrator dashboard.

## 14.2 Schema

| Field | Type | Required | Description |
|---|---|---|---|
| `_id` | ObjectId | Yes | Feedback ID |
| `userId` | ObjectId | Yes | User reference |
| `conversationId` | ObjectId | Yes | Conversation reference |
| `role` | String | Yes | User role |
| `confidenceBefore` | Number | No | Initial confidence |
| `confidenceAfter` | Number | No | Final confidence |
| `concernCategories` | Array | No | User concerns |
| `usefulnessRating` | Number | No | Session usefulness |
| `comments` | String | No | Optional feedback |
| `createdAt` | Date | Yes | Feedback creation |
| `updatedAt` | Date | Yes | Last update |

### Confidence Scale

```text
1 - Strongly against vocational education
2 - Not convinced
3 - Unsure
4 - Somewhat confident
5 - Confident
```

### Usefulness Rating

Range:

```text
1 to 5
```

## 14.3 Sample Document

```json
{
  "_id": "65fb00000000000000000001",
  "userId": "65f100000000000000000001",
  "conversationId": "65f800000000000000000001",
  "role": "student",
  "confidenceBefore": 2,
  "confidenceAfter": 4,
  "concernCategories": [
    "job_security"
  ],
  "usefulnessRating": 5,
  "comments": "The career progression explanation was helpful.",
  "createdAt": "2026-12-01T12:20:00.000Z",
  "updatedAt": "2026-12-01T12:20:00.000Z"
}
```

## 14.4 Sentiment Change Calculation

```text
Sentiment Change = Confidence After - Confidence Before
```

Example:

```text
Before counselling = 2
After counselling  = 4

Change = 4 - 2 = +2
```

A positive score indicates increased self-reported confidence.

A missing pre- or post-counselling score must not be treated as zero.

The administrator dashboard should report the number of complete before-and-after responses and avoid presenting a small or incomplete sample as representative of all families.

---

# 15. Collection Relationship Diagram

The following diagram shows the main database relationships.

```mermaid
erDiagram
    USERS ||--|| PROFILES : has
    USERS ||--o{ CONVERSATIONS : creates
    USERS ||--o{ COUNSELLORREQUESTS : submits
    USERS ||--o{ FEEDBACK : submits

    COURSES ||--o{ COURSEOFFERINGS : available_as
    TRAININGPROVIDERS ||--o{ COURSEOFFERINGS : offers

    COURSES ||--o{ CAREEROUTCOMES : has
    TRAININGPROVIDERS ||--o{ CAREEROUTCOMES : reports
    DATASOURCES ||--o{ CAREEROUTCOMES : supports
    DATASOURCES ||--o{ COURSEOFFERINGS : documents

    CONVERSATIONS ||--o{ MESSAGES : contains
    CONVERSATIONS ||--o{ FEEDBACK : receives
    CONVERSATIONS ||--o{ COUNSELLORREQUESTS : may_escalate_to

    USERS ||--o{ MESSAGES : sends
    USERS ||--o{ COUNSELLORREQUESTS : handles
```

**Important:** MongoDB does not automatically enforce the relationships represented in this diagram. The application must validate references, ownership and permissions in the backend.

---

# 16. Database Indexing Strategy

Indexes will be added to improve frequently used database queries.

## 16.1 Users

| Field | Index Type | Reason |
|---|---|---|
| `email` | Unique, partial | Login |
| `phone` | Unique, partial | Optional phone login |
| `role` | Normal | Role-based queries |
| `status` | Normal | Account management |

Email and phone indexes should only apply to documents where the corresponding field exists and has a valid value.

## 16.2 Profiles

| Field | Index Type | Reason |
|---|---|---|
| `userId` | Unique | One profile per user |
| `location.state` | Normal | Regional filtering |
| `location.district` | Normal | District-level analytics |

## 16.3 Courses

| Field | Index Type | Reason |
|---|---|---|
| `name` | Text | Course search |
| `sector` | Normal | Sector filtering |
| `trade` | Normal | Trade filtering |
| `nsqfLevel` | Normal | Qualification filtering |
| `status` | Normal | Active courses |

## 16.4 Training Providers

| Field | Index Type | Reason |
|---|---|---|
| `providerCode` | Unique, partial | Provider identification |
| `name` | Text | Institute search |
| `address.state` | Normal | State filtering |
| `address.district` | Normal | District filtering |

## 16.5 Course Offerings

| Field | Index Type | Reason |
|---|---|---|
| `courseId` | Normal | Course lookup |
| `providerId` | Normal | Provider lookup |
| `location.district` | Normal | Local course discovery |
| `availabilityStatus` | Normal | Availability filtering |

A compound index should be created for common queries:

```js
{
  courseId: 1,
  providerId: 1,
  availabilityStatus: 1
}
```

## 16.6 Career Outcomes

| Field | Index Type | Reason |
|---|---|---|
| `courseId` | Normal | Course outcome retrieval |
| `providerId` | Normal | Provider outcome retrieval |
| `sourceId` | Normal | Source lookup |
| `verificationStatus` | Normal | Verified data filtering |
| `location.district` | Normal | Local outcome lookup |

Recommended compound index:

```js
{
  courseId: 1,
  providerId: 1,
  verificationStatus: 1,
  "reportingPeriod.end": -1
}
```

## 16.7 Conversations

```js
{
  "participants.userId": 1,
  updatedAt: -1
}
```

## 16.8 Messages

```js
{
  conversationId: 1,
  createdAt: 1,
  _id: 1
}
```

## 16.9 Counsellor Requests

```js
{
  status: 1,
  createdAt: -1
}
```

```js
{
  assignedCounsellorId: 1,
  status: 1,
  createdAt: -1
}
```

## 16.10 Feedback

```js
{
  conversationId: 1,
  userId: 1
}
```

```js
{
  createdAt: -1,
  role: 1
}
```

Indexes should be implemented using Mongoose schema definitions or controlled database initialization. Avoid creating duplicate indexes.

---

# 17. Data Retrieval Examples

This section explains how the backend retrieves related information.

## 17.1 Retrieve a Student Profile

Input:

```text
userId
```

Query:

```js
const profile = await Profile.findOne({
  userId
}).lean();
```

Expected result:

A student profile containing educational background, location, interests and career goals.

## 17.2 Retrieve Courses Based on Interest

Input:

```text
interest = Electrical
```

Query:

```js
const courses = await Course.find({
  sector: "Electrical",
  status: "active"
}).limit(20);
```

Actual recommendation logic must also apply the eligibility checks defined in the backend recommendation service.

## 17.3 Retrieve Available Local Courses

Input:

```text
district = Bardhaman
state = West Bengal
```

Query:

```js
const offerings = await CourseOffering.find({
  "location.district": "Bardhaman",
  "location.state": "West Bengal",
  availabilityStatus: "available"
})
.populate("courseId")
.populate("providerId");
```

This returns offerings along with the related course and provider records.

## 17.4 Retrieve Verified Career Outcomes

Input:

```text
courseId
providerId
district
```

Query:

```js
const outcomes = await CareerOutcome.find({
  courseId,
  providerId,
  "location.district": district,
  verificationStatus: "verified"
})
.populate("sourceId")
.sort({
  "reportingPeriod.end": -1
});
```

If no verified outcome is found, the API must return an explicit unavailable-data result.

It must not silently use unverified figures.

## 17.5 Retrieve Conversation History

```js
const messages = await Message.find({
  conversationId
})
.sort({
  createdAt: 1,
  _id: 1
})
.limit(50);
```

For production use, access must also be checked to ensure the requesting user is an authorised conversation participant.

---

# 18. MongoDB Aggregation for Admin Analytics

The admin dashboard will use MongoDB aggregation pipelines to calculate statistics.

## 18.1 Count Total Users

```js
const totalUsers = await User.countDocuments({
  status: "active"
});
```

## 18.2 Count Users by Role

```js
const usersByRole = await User.aggregate([
  {
    $group: {
      _id: "$role",
      total: {
        $sum: 1
      }
    }
  }
]);
```

## 18.3 Most Common Parental Concerns

Concern counts can be derived from conversation metadata or structured concern events.

Example using conversation concern categories:

```js
const concernStats = await Conversation.aggregate([
  {
    $unwind: "$concernCategories"
  },
  {
    $group: {
      _id: "$concernCategories",
      total: {
        $sum: 1
      }
    }
  },
  {
    $sort: {
      total: -1
    }
  }
]);
```

Use distinct conversation counts if the dashboard is measuring families or sessions rather than the number of concern mentions.

## 18.4 Average Confidence Change

```js
const confidenceStats = await Feedback.aggregate([
  {
    $match: {
      confidenceBefore: {
        $gte: 1,
        $lte: 5
      },
      confidenceAfter: {
        $gte: 1,
        $lte: 5
      }
    }
  },
  {
    $project: {
      difference: {
        $subtract: [
          "$confidenceAfter",
          "$confidenceBefore"
        ]
      }
    }
  },
  {
    $group: {
      _id: null,
      averageChange: {
        $avg: "$difference"
      },
      responses: {
        $sum: 1
      }
    }
  }
]);
```

The dashboard should display `responses` alongside `averageChange` so administrators understand the sample size.

Administrative analytics should use aggregation and anonymisation rather than giving administrators unrestricted access to raw conversations.

---

# 19. Database Security

## 19.1 Password Security

- Never store plain-text passwords.
- Hash passwords using bcrypt or an equivalent password-hashing algorithm.
- Never return `passwordHash` through an API response.
- Exclude sensitive fields from normal user queries where practical.

## 19.2 User Access

- Users may access their own profile.
- Users may access conversations in which they are authorised participants.
- Counsellors may access assigned counselling requests.
- Administrators may access authorised management and aggregated reporting functions.
- No user should access another user's private information without an authorised business purpose.

## 19.3 Sensitive Information

Avoid collecting unnecessary personal information.

The platform should:

- Make household income information optional.
- Collect contact details only when needed.
- Record consent for human counselling contact.
- Avoid storing government identity numbers.
- Avoid collecting unnecessary family or financial details.
- Restrict access to private conversations.

## 19.4 AI Data Access

Gemini must not receive unrestricted database access.

The backend should:

1. Authenticate the user.
2. Verify conversation access.
3. Retrieve only necessary information.
4. Filter outcome data according to verification status.
5. Exclude unnecessary personal identifiers.
6. Construct the AI context.
7. Send the required context to Gemini.

The application should not send passwords, authentication tokens, private contact details or unrelated family records to the AI provider.

---

# 20. Database Environment Configuration

The MongoDB connection string will be stored in the backend environment file.

Example:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.example.mongodb.net/skillsaathi_ai
```

The actual connection string must be obtained from MongoDB Atlas.

Never commit the real connection string to GitHub.

Database connection should be managed through:

```text
server/src/config/database.js
```

A single shared database connection should be established when the backend starts.

---

# 21. Initial Database Seeding

The application requires some initial vocational education data to demonstrate its features.

A seed script should be created:

```text
server/src/seed/
    courses.seed.js
    providers.seed.js
    offerings.seed.js
    sources.seed.js
```

The seed process should:

1. Connect to MongoDB.
2. Check existing records.
3. Insert missing sample data.
4. Avoid unnecessary duplicate entries.
5. Associate course offerings with the correct providers.
6. Import source information.
7. Avoid creating fabricated verified outcomes.

For the hackathon demonstration, course records may use clearly labelled sample data.

Career outcome records should remain pending or unavailable until their source information has been reviewed and verified.

---

# 22. Data Lifecycle and Maintenance

The system should follow these lifecycle principles:

## User Accounts

- Update account status instead of immediately deleting records when account deactivation is required.
- Define an appropriate deletion and retention policy.
- Remove associated personal data when required by the applicable policy.

## Course Information

- Update course information when official qualification details change.
- Mark discontinued courses as inactive.
- Preserve relevant source and update information.

## Career Outcomes

- Maintain reporting periods.
- Record verification dates.
- Do not overwrite historical reporting periods with newer figures.
- Mark outdated records appropriately.
- Preserve source traceability.

## Conversations

- Restrict access to authorised participants.
- Retain only as long as required by the product's disclosed data-retention policy.
- Support deletion requests according to that policy.
- Avoid indefinite retention of unnecessary personal information.

---

# 23. Final Collection Summary

| Collection | Primary Responsibility | Main Reference |
|---|---|---|
| users | Identity and roles | None |
| profiles | User career profile | users |
| courses | Qualification and trade | None |
| trainingproviders | Training institute | None |
| courseofferings | Course-provider availability | courses, trainingproviders |
| careeroutcomes | Employment data | courses, trainingproviders, datasources |
| datasources | Evidence and verification | users |
| conversations | Counselling sessions | users, profiles |
| messages | Chat history | conversations, users |
| counsellorrequests | Human escalation | users, conversations |
| feedback | Confidence and satisfaction | users, conversations |

---

# 24. Final Database Design Summary

SkillSaathi AI uses MongoDB Atlas to store its users, profiles, vocational education information, career outcomes and counselling records.

The database separates authentication information from career profiles, course definitions from provider-specific offerings, and conversation metadata from individual chat messages.

Career outcomes are connected to specific courses, providers, reporting periods and evidence sources so that the AI counsellor can provide traceable information.

The database also supports family counselling, human counsellor escalation, feedback collection and administrative analytics.

The schema is designed for the initial hackathon MVP while allowing future expansion into additional languages, training providers, vocational qualifications and employment datasets.

---

**Document:** `DATABASE_SCHEMA.md`  
**Version:** 1.0  
**Project:** SkillSaathi AI  
**Next Document:** `API_DOCUMENTATION.md`