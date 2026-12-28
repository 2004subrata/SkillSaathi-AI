# SkillSaathi AI
## API Documentation

**File:** `API_DOCUMENTATION.md`  
**Project:** SkillSaathi AI  
**Version:** 1.0  
**Status:** Initial API Specification  
**Base Path:** `/api/v1`  
**Backend:** Node.js + Express.js  
**Database:** MongoDB Atlas  
**AI Provider:** Google Gemini API  
**Validation:** Zod  
**Communication:** REST API + JSON

---

# 1. Introduction

## 1.1 Purpose

This document defines the REST API architecture of SkillSaathi AI.

It explains how the React frontend communicates with the Express backend and how the backend processes requests through services, MongoDB and the Gemini API.

It specifies:

- API endpoints.
- HTTP methods.
- Authentication requirements.
- User permissions.
- Request parameters.
- Request body structures.
- Response formats.
- Validation rules.
- HTTP status codes.
- Error handling.
- AI counselling communication.
- Administrative operations.

This document will act as the implementation reference for frontend and backend development.

## 1.2 API Design Principles

The APIs must follow these principles:

1. Use RESTful endpoint naming.
2. Use `/api/v1` for API versioning.
3. Use JSON for request and response bodies.
4. Use appropriate HTTP methods.
5. Validate all incoming data using Zod.
6. Authenticate protected endpoints.
7. Implement role-based access control.
8. Use consistent response structures.
9. Keep business logic inside service modules.
10. Use meaningful HTTP status codes.
11. Never expose internal server errors to clients.
12. Never expose Gemini API keys or MongoDB credentials.
13. Apply pagination to potentially large result sets.
14. Return only the data required by the requesting user.

---

# 2. API Configuration

## 2.1 Development Base URL

```text
http://localhost:5000/api/v1
```

## 2.2 Production Base URL

```text
https://your-backend-domain.onrender.com/api/v1
```

## 2.3 API Content Type

Request and response content type:

```http
Content-Type: application/json
```

## 2.4 Authentication

Authentication will use JWT stored in a Secure, HttpOnly cookie.

Example cookie configuration:

```js
{
  httpOnly: true,
  secure: true,
  sameSite: "none",
  path: "/",
  maxAge: 86400000
}
```

The production frontend and backend use separate hosting domains, so cookie configuration and CORS must support the deployed origins.

State-changing cookie-authenticated requests must also use an appropriate CSRF protection mechanism.

The frontend must send credentials:

```js
axios.defaults.withCredentials = true;
```

The backend must configure CORS for the explicitly allowed frontend origin.

For local development, cookie settings may be adjusted to match the local HTTP environment.

## 2.5 Authentication Header

JWT cookies are the primary authentication mechanism.

Example request:

```http
GET /api/v1/auth/me HTTP/1.1
Host: localhost:5000
Cookie: accessToken=<jwt-token>
```

The frontend must not manually construct or expose the authentication cookie.

---

# 3. Standard API Response Structure

Every API response should follow a consistent structure.

## 3.1 Success Response

```json
{
  "success": true,
  "message": "Request completed successfully",
  "data": {}
}
```

## 3.2 Success Response with Collection

```json
{
  "success": true,
  "message": "Courses retrieved successfully",
  "data": {
    "items": [],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 50,
      "totalPages": 5
    }
  }
}
```

## 3.3 Error Response

```json
{
  "success": false,
  "message": "Invalid request data",
  "error": {
    "code": "VALIDATION_ERROR",
    "details": []
  }
}
```

## 3.4 Validation Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "error": {
    "code": "VALIDATION_ERROR",
    "details": [
      {
        "field": "message",
        "message": "Message is required"
      }
    ]
  }
}
```

## 3.5 Internal Server Error

```json
{
  "success": false,
  "message": "An unexpected error occurred",
  "error": {
    "code": "INTERNAL_SERVER_ERROR"
  }
}
```

Internal stack traces, database credentials and provider error details must never be returned to the frontend.

---

# 4. HTTP Status Codes

| Status Code | Meaning | Usage |
|---|---|---|
| 200 | OK | Successful request |
| 201 | Created | Resource created |
| 204 | No Content | Successful deletion or empty response |
| 400 | Bad Request | Invalid request |
| 401 | Unauthorized | Missing or invalid authentication |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource does not exist |
| 409 | Conflict | Duplicate or conflicting resource |
| 422 | Unprocessable Entity | Valid JSON but invalid business operation |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Unexpected backend error |
| 502 | Bad Gateway | External AI provider failure |
| 503 | Service Unavailable | Temporarily unavailable service |
| 504 | Gateway Timeout | External service timeout |

---

# 5. Authentication APIs

Base path:

```text
/api/v1/auth
```

Authentication is required for logout and user-session operations.

## 5.1 Register User

**Endpoint:**

```http
POST /api/v1/auth/register
```

**Access:** Public

**Purpose:**

Creates a new student or parent account.

Public registration must not allow users to create administrator or counsellor accounts.

### Request Body

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "password": "SecurePassword123",
  "role": "student",
  "preferredLanguage": "bn"
}
```

The email or phone number must provide a valid login identifier according to the registration configuration.

### Validation

| Field | Rule |
|---|---|
| name | Required string |
| email | Valid email when supplied |
| phone | Valid phone when supplied |
| password | Must satisfy password policy |
| role | `student` or `parent` only |
| preferredLanguage | Supported language code |

### Success Response

**Status:** `201 Created`

```json
{
  "success": true,
  "message": "Account created successfully",
  "data": {
    "user": {
      "id": "65f100000000000000000001",
      "name": "Rahul Sharma",
      "email": "rahul@example.com",
      "role": "student",
      "preferredLanguage": "bn"
    }
  }
}
```

The backend must hash the password before storing the user.

The response must not include `password` or `passwordHash`.

## 5.2 Login User

**Endpoint:**

```http
POST /api/v1/auth/login
```

**Access:** Public

### Request Body

```json
{
  "email": "rahul@example.com",
  "password": "SecurePassword123"
}
```

### Success Response

**Status:** `200 OK`

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "65f100000000000000000001",
      "name": "Rahul Sharma",
      "role": "student",
      "preferredLanguage": "bn"
    }
  }
}
```

The backend sets the authentication cookie using the `Set-Cookie` response header.

The JWT must not be included in the JSON response when using HttpOnly cookie authentication.

## 5.3 Logout User

**Endpoint:**

```http
POST /api/v1/auth/logout
```

**Access:** Authenticated

### Request Body

No request body required.

### Success Response

**Status:** `200 OK`

```json
{
  "success": true,
  "message": "Logout successful",
  "data": null
}
```

The backend invalidates or expires the authentication session according to the chosen token strategy and clears the authentication cookie.

## 5.4 Get Current User

**Endpoint:**

```http
GET /api/v1/auth/me
```

**Access:** Authenticated

### Success Response

```json
{
  "success": true,
  "message": "User retrieved successfully",
  "data": {
    "user": {
      "id": "65f100000000000000000001",
      "name": "Rahul Sharma",
      "email": "rahul@example.com",
      "role": "student",
      "preferredLanguage": "bn"
    }
  }
}
```

---

# 6. User Profile APIs

Base path:

```text
/api/v1/users
```

## 6.1 Get My Profile

**Endpoint:**

```http
GET /api/v1/users/me/profile
```

**Access:** Authenticated

### Success Response

```json
{
  "success": true,
  "message": "Profile retrieved successfully",
  "data": {
    "profile": {
      "id": "65f200000000000000000001",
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
        "Technical Employment"
      ],
      "preferredLanguage": "bn"
    }
  }
}
```

## 6.2 Create or Update My Profile

**Endpoint:**

```http
PUT /api/v1/users/me/profile
```

**Access:** Authenticated

Creates the user's profile if it does not exist, or updates the existing profile.

### Request Body

```json
{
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
    "Further Education"
  ],
  "incomeBracket": "prefer_not_to_say",
  "workPreference": [
    "Technical Work"
  ],
  "preferredLanguage": "bn"
}
```

### Success Response

```json
{
  "success": true,
  "message": "Profile saved successfully",
  "data": {
    "profile": {
      "id": "65f200000000000000000001",
      "education": {
        "qualification": "12th",
        "stream": "Science",
        "completionYear": 2026
      },
      "preferredLanguage": "bn"
    }
  }
}
```

The backend must derive the user ID from the authenticated session rather than accepting an arbitrary user ID from the request body.

## 6.3 Update User Preferences

**Endpoint:**

```http
PATCH /api/v1/users/me/preferences
```

**Access:** Authenticated

### Request Body

```json
{
  "preferredLanguage": "hi"
}
```

### Success Response

```json
{
  "success": true,
  "message": "Preferences updated successfully",
  "data": {
    "preferredLanguage": "hi"
  }
}
```

---

# 7. Course APIs

Base path:

```text
/api/v1/courses
```

Public users may browse published active courses. Course management operations require administrator access.

## 7.1 Get All Courses

**Endpoint:**

```http
GET /api/v1/courses
```

**Access:** Public

### Query Parameters

| Parameter | Type | Description |
|---|---|---|
| page | Number | Page number |
| limit | Number | Results per page |
| search | String | Search course name |
| sector | String | Filter by sector |
| trade | String | Filter by trade |
| nsqfLevel | Number | Filter by qualification level |
| state | String | Optional availability state |
| district | String | Optional availability district |

### Example Request

```http
GET /api/v1/courses?page=1&limit=10&sector=Electrical
```

### Success Response

```json
{
  "success": true,
  "message": "Courses retrieved successfully",
  "data": {
    "items": [
      {
        "id": "65f300000000000000000001",
        "name": "Electrician",
        "sector": "Electrical",
        "trade": "Electrician",
        "nsqfLevel": 4,
        "description": "Training in electrical installation and maintenance",
        "status": "active"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 1,
      "totalPages": 1
    }
  }
}
```

Only active, published course records should be returned publicly.

## 7.2 Get Course by ID

**Endpoint:**

```http
GET /api/v1/courses/:courseId
```

**Access:** Public

### Example Request

```http
GET /api/v1/courses/65f300000000000000000001
```

### Success Response

```json
{
  "success": true,
  "message": "Course retrieved successfully",
  "data": {
    "course": {
      "id": "65f300000000000000000001",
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
        "requirements": []
      },
      "skills": [
        "Electrical Installation",
        "Electrical Maintenance"
      ],
      "jobRoles": [
        "Electrician",
        "Maintenance Technician"
      ]
    }
  }
}
```

The response must include qualification source information or indicate when information is still pending verification.

## 7.3 Create Course

**Endpoint:**

```http
POST /api/v1/courses
```

**Access:** Admin

### Request Body

```json
{
  "name": "Electrician",
  "qualificationCode": null,
  "sector": "Electrical",
  "trade": "Electrician",
  "nsqfLevel": 4,
  "duration": {
    "value": 2,
    "unit": "years"
  },
  "eligibility": {
    "minimumQualification": "10th",
    "requirements": []
  },
  "skills": [
    "Electrical Installation",
    "Electrical Maintenance"
  ],
  "jobRoles": [
    "Electrician",
    "Maintenance Technician"
  ],
  "description": "Vocational electrical training",
  "languages": [
    "en",
    "bn",
    "hi"
  ],
  "status": "active"
}
```

### Success Response

**Status:** `201 Created`

```json
{
  "success": true,
  "message": "Course created successfully",
  "data": {
    "courseId": "65f300000000000000000001"
  }
}
```

Qualification details must be reviewed before being represented as officially verified.

## 7.4 Update Course

**Endpoint:**

```http
PATCH /api/v1/courses/:courseId
```

**Access:** Admin

Accepts validated course fields to update.

### Success Response

```json
{
  "success": true,
  "message": "Course updated successfully",
  "data": {
    "courseId": "65f300000000000000000001"
  }
}
```

## 7.5 Deactivate Course

**Endpoint:**

```http
DELETE /api/v1/courses/:courseId
```

**Access:** Admin

For MVP, this operation should deactivate the course rather than immediately hard-delete a record referenced by historical outcomes.

### Success Response

```json
{
  "success": true,
  "message": "Course deactivated successfully",
  "data": null
}
```

---

# 8. Training Provider and Course Offering APIs

Base paths:

```text
/api/v1/providers
/api/v1/offerings
```

## 8.1 Get Training Providers

**Endpoint:**

```http
GET /api/v1/providers
```

**Access:** Public

### Query Parameters

- `state`
- `district`
- `providerType`
- `search`
- `page`
- `limit`

### Example Request

```http
GET /api/v1/providers?state=West%20Bengal&district=Bardhaman
```

### Success Response

```json
{
  "success": true,
  "message": "Training providers retrieved successfully",
  "data": {
    "items": [
      {
        "id": "65f400000000000000000001",
        "name": "Example Industrial Training Institute",
        "providerType": "government",
        "address": {
          "state": "West Bengal",
          "district": "Bardhaman",
          "city": "Bardhaman"
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 1,
      "totalPages": 1
    }
  }
}
```

Only published provider information should be visible publicly.

## 8.2 Get Provider Details

**Endpoint:**

```http
GET /api/v1/providers/:providerId
```

**Access:** Public

Returns provider information and published course offerings.

## 8.3 Create Training Provider

**Endpoint:**

```http
POST /api/v1/providers
```

**Access:** Admin

### Request Body

```json
{
  "name": "Example Training Institute",
  "providerType": "government",
  "address": {
    "state": "West Bengal",
    "district": "Bardhaman",
    "city": "Bardhaman",
    "pincode": "713101"
  },
  "status": "active"
}
```

### Success Response

```json
{
  "success": true,
  "message": "Training provider created successfully",
  "data": {
    "providerId": "65f400000000000000000001"
  }
}
```

## 8.4 Get Course Offerings

**Endpoint:**

```http
GET /api/v1/offerings
```

**Access:** Public

### Query Parameters

| Parameter | Description |
|---|---|
| courseId | Filter by course |
| providerId | Filter by training provider |
| state | Filter by state |
| district | Filter by district |
| availabilityStatus | Filter by availability |
| page | Page number |
| limit | Results per page |

### Example Request

```http
GET /api/v1/offerings?district=Bardhaman&availabilityStatus=available
```

### Success Response

```json
{
  "success": true,
  "message": "Course offerings retrieved successfully",
  "data": {
    "items": [
      {
        "id": "65f500000000000000000001",
        "course": {
          "id": "65f300000000000000000001",
          "name": "Electrician"
        },
        "provider": {
          "id": "65f400000000000000000001",
          "name": "Example Training Institute"
        },
        "location": {
          "state": "West Bengal",
          "district": "Bardhaman"
        },
        "availabilityStatus": "available"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 1,
      "totalPages": 1
    }
  }
}
```

## 8.5 Create Course Offering

**Endpoint:**

```http
POST /api/v1/offerings
```

**Access:** Admin

Creates a relationship between an existing course and training provider.

---

# 9. Career Outcome APIs

Base path:

```text
/api/v1/outcomes
```

## 9.1 Get Career Outcomes

**Endpoint:**

```http
GET /api/v1/outcomes
```

**Access:** Public

Returns published verified career outcome records by default.

### Query Parameters

- `courseId`
- `providerId`
- `jobRole`
- `state`
- `district`
- `page`
- `limit`

An ordinary user cannot override the verification filter to access pending or rejected records.

### Example Request

```http
GET /api/v1/outcomes?courseId=65f300000000000000000001&district=Bardhaman
```

### Success Response

```json
{
  "success": true,
  "message": "Career outcomes retrieved successfully",
  "data": {
    "items": [
      {
        "id": "65f600000000000000000001",
        "jobRole": "Electrician",
        "verificationStatus": "verified",
        "placement": {
          "enrolledCount": 100,
          "placedCount": 65,
          "placementRate": 65
        },
        "earnings": {
          "minimum": 12000,
          "maximum": 20000,
          "currency": "INR",
          "frequency": "monthly",
          "statisticType": "reported_range"
        },
        "reportingPeriod": {
          "start": "2025-04-01T00:00:00.000Z",
          "end": "2026-03-31T00:00:00.000Z"
        },
        "source": {
          "title": "Example verified outcome report",
          "publisher": "Example Publisher"
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 1,
      "totalPages": 1
    }
  }
}
```

The above figures are illustrative response data only. They must not be inserted into the production database or represented as actual Bardhaman employment outcomes.

If verified information is unavailable, return an empty list and explain that verified data is currently unavailable.

## 9.2 Get Outcome by ID

**Endpoint:**

```http
GET /api/v1/outcomes/:outcomeId
```

**Access:** Public for published verified records.

## 9.3 Create Career Outcome

**Endpoint:**

```http
POST /api/v1/outcomes
```

**Access:** Admin

### Request Body

```json
{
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
    "enrolledCount": 100,
    "placedCount": 65,
    "placementRate": 65,
    "definition": "Example reporting definition"
  },
  "earnings": {
    "minimum": 12000,
    "maximum": 20000,
    "currency": "INR",
    "frequency": "monthly",
    "statisticType": "reported_range"
  },
  "sampleSize": 100,
  "sourceId": "65f700000000000000000001"
}
```

The example demonstrates the payload structure. An admin-created record should initially have a pending verification status unless the authorised verification workflow has been completed.

The backend must verify that the referenced source exists and that outcome values are internally consistent.

## 9.4 Verify Career Outcome

**Endpoint:**

```http
PATCH /api/v1/outcomes/:outcomeId/verification
```

**Access:** Admin with outcome-verification permission.

### Request Body

```json
{
  "verificationStatus": "verified",
  "verificationNotes": "Source and reporting methodology reviewed"
}
```

### Success Response

```json
{
  "success": true,
  "message": "Career outcome verification status updated",
  "data": {
    "outcomeId": "65f600000000000000000001",
    "verificationStatus": "verified"
  }
}
```

The backend should record the verifying administrator and timestamp.

Pending, estimated, and rejected records must not be presented as verified outcomes.

---

# 10. Data Source APIs

Base path:

```text
/api/v1/sources
```

## 10.1 Get Data Sources

**Endpoint:**

```http
GET /api/v1/sources
```

**Access:** Public for sources referenced by published information.

### Success Response

```json
{
  "success": true,
  "message": "Sources retrieved successfully",
  "data": {
    "items": [
      {
        "id": "65f700000000000000000001",
        "title": "Example Training Outcome Report",
        "publisher": "Example Publisher",
        "sourceType": "official_government",
        "verificationStatus": "verified"
      }
    ]
  }
}
```

## 10.2 Create Data Source

**Endpoint:**

```http
POST /api/v1/sources
```

**Access:** Admin

### Request Body

```json
{
  "title": "Vocational Training Outcome Report",
  "publisher": "Publishing Organisation",
  "sourceType": "official_government",
  "sourceUrl": "https://example.gov.in/report",
  "publishedAt": "2026-01-01T00:00:00.000Z",
  "methodology": "Describe the reported data methodology"
}
```

### Success Response

```json
{
  "success": true,
  "message": "Data source created successfully",
  "data": {
    "sourceId": "65f700000000000000000001",
    "verificationStatus": "pending"
  }
}
```

## 10.3 Update Data Source

**Endpoint:**

```http
PATCH /api/v1/sources/:sourceId
```

**Access:** Admin

Updates the source's descriptive and verification metadata.

---

# 11. AI Counselling APIs

Base path:

```text
/api/v1/chat
```

The AI counselling APIs are the most important APIs in SkillSaathi AI.

They connect the frontend chat interface with the backend counselling service and Gemini API.

## 11.1 Create Conversation

**Endpoint:**

```http
POST /api/v1/chat/conversations
```

**Access:** Authenticated student or parent.

### Request Body

```json
{
  "mode": "family",
  "language": "bn",
  "learnerProfileId": "65f200000000000000000001"
}
```

### Validation

| Field | Rule |
|---|---|
| mode | student, parent or family |
| language | Supported language code |
| learnerProfileId | Optional valid profile ID with access permission |

The backend should derive the creator and participant list from the authenticated user and authorised family relationships.

The `family` mode does not automatically grant access to another person's private profile.

### Success Response

**Status:** `201 Created`

```json
{
  "success": true,
  "message": "Counselling conversation created",
  "data": {
    "conversation": {
      "id": "65f800000000000000000001",
      "mode": "family",
      "language": "bn",
      "status": "active",
      "startedAt": "2026-12-01T12:00:00.000Z"
    }
  }
}
```

## 11.2 Send Chat Message

**Endpoint:**

```http
POST /api/v1/chat/:conversationId/messages
```

**Access:** Authorised conversation participant.

### Request Body

```json
{
  "message": "ITI korle ki bhalo chakri pawa jay?",
  "language": "bn",
  "mode": "family"
}
```

The selected conversation mode and language should normally come from the stored conversation. Any supplied override must be validated and explicitly supported.

### Backend Processing

1. Authenticate the user.
2. Verify conversation access.
3. Validate the message.
4. Save the user message.
5. Retrieve relevant course and career information.
6. Retrieve recent conversation history.
7. Apply the selected counselling prompt.
8. Call Gemini API.
9. Validate the generated response.
10. Save the assistant message.
11. Update the conversation's last-message timestamp.
12. Return the response.

### Success Response

```json
{
  "success": true,
  "message": "AI response generated successfully",
  "data": {
    "userMessage": {
      "id": "65f900000000000000000001",
      "content": "ITI korle ki bhalo chakri pawa jay?",
      "language": "bn"
    },
    "assistantMessage": {
      "id": "65f900000000000000000002",
      "content": "আইটিআই প্রশিক্ষণ বিভিন্ন প্রযুক্তিগত কাজের সুযোগ তৈরি করতে পারে। তবে চাকরি ও বেতনের সুযোগ নির্ভর করে ট্রেড, দক্ষতা এবং স্থানীয় কর্মসংস্থানের উপর।",
      "language": "bn",
      "concernCategory": "job_security"
    },
    "evidence": [],
    "suggestedCourses": [],
    "needsHuman": false
  }
}
```

The Bengali response is illustrative, not an employment guarantee.

`evidence` must contain the references actually retrieved and used. It must not claim that a statistic is verified when the underlying record is not verified.

### AI Provider Failure Response

**Status:** `502 Bad Gateway`

```json
{
  "success": false,
  "message": "The counselling service is temporarily unavailable",
  "error": {
    "code": "AI_PROVIDER_ERROR"
  }
}
```

If the user message has already been saved, avoid inserting a duplicate user message automatically when the user retries the request.

The frontend should show an appropriate retry option.

## 11.3 Get Conversation History

**Endpoint:**

```http
GET /api/v1/chat/:conversationId/messages
```

**Access:** Authorised conversation participant.

### Query Parameters

- `page`
- `limit`
- `before`
- `after`

### Success Response

```json
{
  "success": true,
  "message": "Messages retrieved successfully",
  "data": {
    "items": [
      {
        "id": "65f900000000000000000001",
        "sender": "user",
        "content": "Tell me about electrician training",
        "language": "en",
        "createdAt": "2026-12-01T12:00:00.000Z"
      },
      {
        "id": "65f900000000000000000002",
        "sender": "assistant",
        "content": "Electrician training focuses on electrical installation and maintenance.",
        "language": "en",
        "createdAt": "2026-12-01T12:00:05.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 2,
      "totalPages": 1
    }
  }
}
```

## 11.4 Get My Conversations

**Endpoint:**

```http
GET /api/v1/chat/conversations
```

**Access:** Authenticated

Returns conversations in which the authenticated user is an authorised participant.

### Query Parameters

- `status`
- `mode`
- `page`
- `limit`

### Success Response

```json
{
  "success": true,
  "message": "Conversations retrieved successfully",
  "data": {
    "items": [
      {
        "id": "65f800000000000000000001",
        "mode": "family",
        "language": "bn",
        "status": "active",
        "lastMessageAt": "2026-12-01T12:05:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 1,
      "totalPages": 1
    }
  }
}
```

## 11.5 Complete Conversation

**Endpoint:**

```http
PATCH /api/v1/chat/conversations/:conversationId/complete
```

**Access:** Authorised conversation participant.

### Success Response

```json
{
  "success": true,
  "message": "Conversation completed successfully",
  "data": {
    "conversationId": "65f800000000000000000001",
    "status": "completed"
  }
}
```

Only conversations that can legitimately be completed should accept this operation.

---

# 12. Career Recommendation APIs

Base path:

```text
/api/v1/recommendations
```

## 12.1 Get Personalised Recommendations

**Endpoint:**

```http
POST /api/v1/recommendations
```

**Access:** Authenticated student.

The backend uses the student's stored profile and verified course information to calculate recommendations.

### Request Body

```json
{
  "interests": [
    "Electrical",
    "Computer Technology"
  ],
  "careerGoals": [
    "Technical Employment"
  ],
  "location": {
    "state": "West Bengal",
    "district": "Bardhaman"
  }
}
```

The backend must validate that the supplied information is consistent with the authenticated user's profile and should not rely on client-provided eligibility claims.

### Recommendation Factors

| Factor | Weight |
|---|---:|
| Interest Match | 35% |
| Education Eligibility | 25% |
| Local Opportunities | 20% |
| Career Goal Match | 20% |

Eligibility is a mandatory requirement, not merely a ranking factor.

### Success Response

```json
{
  "success": true,
  "message": "Recommendations generated successfully",
  "data": {
    "items": [
      {
        "courseId": "65f300000000000000000001",
        "courseName": "Electrician",
        "score": 85,
        "eligibilityStatus": "eligible",
        "matchReasons": [
          "Matches electrical interests",
          "Matches stated career goals"
        ]
      }
    ]
  }
}
```

The score is an internal matching score, not a probability of employment or admission.

Courses with unavailable or unverified eligibility details must be marked accordingly rather than automatically labelled eligible.

---

# 13. Career Pathway APIs

Base path:

```text
/api/v1/pathways
```

## 13.1 Get Career Pathway by Course

**Endpoint:**

```http
GET /api/v1/pathways/:courseId
```

**Access:** Public

### Success Response

```json
{
  "success": true,
  "message": "Career pathway retrieved successfully",
  "data": {
    "courseId": "65f300000000000000000001",
    "courseName": "Electrician",
    "pathways": [
      {
        "title": "Vocational Qualification",
        "description": "Complete the relevant vocational training"
      },
      {
        "title": "Technical Employment",
        "description": "Explore relevant entry-level technical roles"
      },
      {
        "title": "Further Skill Development",
        "description": "Pursue relevant advanced training"
      }
    ]
  }
}
```

Pathways must be based on qualification and progression information supported by the relevant source. The example is illustrative.

---

# 14. Human Counsellor APIs

Base path:

```text
/api/v1/counsellors
```

## 14.1 Create Counselling Request

**Endpoint:**

```http
POST /api/v1/counsellors/requests
```

**Access:** Authenticated student or parent.

### Request Body

```json
{
  "conversationId": "65f800000000000000000001",
  "concernCategory": "job_security",
  "description": "We need more information about employment opportunities after training.",
  "preferredContactMethod": "phone",
  "contactDetails": {
    "phone": "+919876543210"
  },
  "consentToContact": true
}
```

### Validation

- Concern category must be valid.
- Description is required.
- Contact method must be supported.
- Contact details must match the selected method.
- Consent must be explicitly provided.
- A referenced conversation must be accessible to the requester.

### Success Response

**Status:** `201 Created`

```json
{
  "success": true,
  "message": "Counselling request submitted successfully",
  "data": {
    "request": {
      "id": "65fa00000000000000000001",
      "status": "pending",
      "createdAt": "2026-12-01T12:10:00.000Z"
    }
  }
}
```

## 14.2 Get My Counselling Requests

**Endpoint:**

```http
GET /api/v1/counsellors/requests/my
```

**Access:** Authenticated student or parent.

### Success Response

```json
{
  "success": true,
  "message": "Counselling requests retrieved successfully",
  "data": {
    "items": [
      {
        "id": "65fa00000000000000000001",
        "concernCategory": "job_security",
        "status": "pending",
        "createdAt": "2026-12-01T12:10:00.000Z"
      }
    ]
  }
}
```

## 14.3 Get Assigned Counselling Requests

**Endpoint:**

```http
GET /api/v1/counsellors/requests/assigned
```

**Access:** Counsellor.

Returns requests assigned to the authenticated counsellor.

### Success Response

```json
{
  "success": true,
  "message": "Assigned requests retrieved successfully",
  "data": {
    "items": [
      {
        "id": "65fa00000000000000000001",
        "concernCategory": "job_security",
        "description": "The family needs employment guidance.",
        "status": "assigned",
        "createdAt": "2026-12-01T12:10:00.000Z"
      }
    ]
  }
}
```

Private contact information should only be returned when required for an authorised counselling task.

## 14.4 Assign Counsellor

**Endpoint:**

```http
PATCH /api/v1/counsellors/requests/:requestId/assign
```

**Access:** Admin.

### Request Body

```json
{
  "counsellorId": "65f100000000000000000010"
}
```

The backend must verify that the assigned user has the counsellor role and is eligible to receive the request.

### Success Response

```json
{
  "success": true,
  "message": "Counsellor assigned successfully",
  "data": {
    "requestId": "65fa00000000000000000001",
    "status": "assigned"
  }
}
```

## 14.5 Update Counselling Request Status

**Endpoint:**

```http
PATCH /api/v1/counsellors/requests/:requestId/status
```

**Access:** Assigned counsellor or Admin.

### Request Body

```json
{
  "status": "in_progress"
}
```

Allowed statuses:

```text
pending
assigned
in_progress
resolved
cancelled
```

The backend must enforce valid status transitions and record the update.

### Success Response

```json
{
  "success": true,
  "message": "Request status updated successfully",
  "data": {
    "requestId": "65fa00000000000000000001",
    "status": "in_progress"
  }
}
```

---

# 15. Feedback APIs

Base path:

```text
/api/v1/feedback
```

## 15.1 Submit Initial Confidence Feedback

**Endpoint:**

```http
POST /api/v1/feedback
```

**Access:** Authenticated student or parent.

This endpoint records the initial confidence score associated with a counselling conversation.

### Request Body

```json
{
  "conversationId": "65f800000000000000000001",
  "role": "parent",
  "confidenceBefore": 2,
  "concernCategories": [
    "income_potential",
    "job_security"
  ]
}
```

### Success Response

```json
{
  "success": true,
  "message": "Initial feedback recorded successfully",
  "data": {
    "feedbackId": "65fb00000000000000000001"
  }
}
```

## 15.2 Submit Final Feedback

**Endpoint:**

```http
PATCH /api/v1/feedback/:feedbackId
```

**Access:** Feedback owner.

### Request Body

```json
{
  "confidenceAfter": 4,
  "usefulnessRating": 5,
  "comments": "The counselling session was useful."
}
```

### Success Response

```json
{
  "success": true,
  "message": "Final feedback submitted successfully",
  "data": {
    "feedbackId": "65fb00000000000000000001",
    "confidenceBefore": 2,
    "confidenceAfter": 4,
    "confidenceChange": 2
  }
}
```

The backend must verify that the feedback belongs to the authenticated user and that the conversation is accessible to them.

---

# 16. Admin Analytics APIs

Base path:

```text
/api/v1/admin/analytics
```

All endpoints in this section require administrator access.

## 16.1 Get Dashboard Summary

**Endpoint:**

```http
GET /api/v1/admin/analytics/summary
```

**Access:** Admin.

### Query Parameters

| Parameter | Description |
|---|---|
| startDate | Reporting start date |
| endDate | Reporting end date |
| state | Optional state filter |
| district | Optional district filter |

### Success Response

```json
{
  "success": true,
  "message": "Dashboard summary retrieved successfully",
  "data": {
    "totalUsers": 1240,
    "studentCount": 780,
    "parentCount": 460,
    "totalConversations": 950,
    "counsellorRequests": 86,
    "averageConfidenceChange": 1.2,
    "confidenceResponses": 300
  }
}
```

All values above are illustrative sample data.

## 16.2 Get Parental Concern Statistics

**Endpoint:**

```http
GET /api/v1/admin/analytics/concerns
```

**Access:** Admin.

### Success Response

```json
{
  "success": true,
  "message": "Concern analytics retrieved successfully",
  "data": {
    "items": [
      {
        "category": "income_potential",
        "count": 150
      },
      {
        "category": "job_security",
        "count": 120
      },
      {
        "category": "social_recognition",
        "count": 75
      },
      {
        "category": "safety",
        "count": 45
      }
    ]
  }
}
```

## 16.3 Get Location-Wise Analytics

**Endpoint:**

```http
GET /api/v1/admin/analytics/locations
```

**Access:** Admin.

### Success Response

```json
{
  "success": true,
  "message": "Location analytics retrieved successfully",
  "data": {
    "items": [
      {
        "state": "West Bengal",
        "district": "Bardhaman",
        "conversationCount": 120,
        "parentParticipation": 75
      }
    ]
  }
}
```

## 16.4 Get Sentiment Statistics

**Endpoint:**

```http
GET /api/v1/admin/analytics/sentiment
```

**Access:** Admin.

### Success Response

```json
{
  "success": true,
  "message": "Sentiment analytics retrieved successfully",
  "data": {
    "distribution": {
      "positive": 55,
      "neutral": 30,
      "concerned": 15
    },
    "confidence": {
      "averageBefore": 2.6,
      "averageAfter": 3.8,
      "averageChange": 1.2,
      "responses": 300
    }
  }
}
```

Percentages and scores above are illustrative.

Sentiment labels inferred from AI analysis must be distinguished from directly submitted confidence feedback.

## 16.5 Get Course Interest Statistics

**Endpoint:**

```http
GET /api/v1/admin/analytics/course-interest
```

**Access:** Admin.

### Success Response

```json
{
  "success": true,
  "message": "Course interest statistics retrieved successfully",
  "data": {
    "items": [
      {
        "courseName": "Electrician",
        "interestCount": 120
      },
      {
        "courseName": "Computer Hardware",
        "interestCount": 95
      }
    ]
  }
}
```

Analytics should use aggregate statistics and avoid disclosing unnecessary personal conversation information.

---

# 17. API Access Control Summary

| API Module | Public | Student | Parent | Counsellor | Admin |
|---|---|---|---|---|---|
| Registration | Yes | - | - | - | - |
| Login | Yes | - | - | - | - |
| Profile APIs | No | Own | Own | Own | Restricted |
| Course browsing | Yes | Yes | Yes | Yes | Yes |
| Course management | No | No | No | No | Yes |
| Provider browsing | Yes | Yes | Yes | Yes | Yes |
| Provider management | No | No | No | No | Yes |
| Outcome browsing | Verified only | Yes | Yes | Yes | Yes |
| Outcome verification | No | No | No | No | Yes |
| AI counselling | No | Yes | Yes | Optional | Optional |
| Recommendations | No | Yes | No | Optional | Yes |
| Career pathways | Yes | Yes | Yes | Yes | Yes |
| Counselling request | No | Yes | Yes | No | Yes |
| Assigned requests | No | No | No | Own assignments | Yes |
| Feedback | No | Own | Own | No | Aggregated |
| Analytics | No | No | No | No | Yes |

The backend must enforce this table through authentication and role middleware.

Frontend route protection is supplementary and does not replace backend authorisation.

---

# 18. API Validation Rules

All incoming request bodies must be validated using Zod before reaching business services.

## 18.1 General Validation

- Reject invalid data types.
- Reject invalid MongoDB ObjectIds.
- Enforce string length limits.
- Enforce enum values.
- Validate required fields.
- Reject unexpected fields where strict schemas are used.
- Validate date formats.
- Validate numeric ranges.

## 18.2 Chat Validation

Example:

```js
const chatSchema = z.object({
  message: z.string()
    .trim()
    .min(1)
    .max(3000),

  language: z.enum([
    "en",
    "bn",
    "hi",
    "or",
    "ta",
    "te",
    "mr",
    "gu"
  ]),

  mode: z.enum([
    "student",
    "parent",
    "family"
  ]).optional()
});
```

The backend should also apply request-size limits, conversation ownership checks and rate limits.

## 18.3 Course Validation

- Course name must not be empty.
- NSQF level must be within the application's supported range.
- Duration must use valid values and units.
- Skills and job roles must be arrays.
- Qualification details must be checked against appropriate source records before being published as verified.

## 18.4 Outcome Validation

- Placement counts must be valid non-negative integers.
- Placed count must not exceed its defined denominator.
- Placement rate must be within 0–100.
- Earnings minimum must not exceed earnings maximum.
- Currency and earnings frequency must be specified.
- Reporting period end must not precede its start.
- Source ID must reference an existing source.
- Verification transitions must be authorised.

---

# 19. Pagination and Filtering

Collection APIs should use consistent pagination.

Example:

```http
GET /api/v1/courses?page=1&limit=10
```

Expected pagination response:

```json
{
  "page": 1,
  "limit": 10,
  "total": 100,
  "totalPages": 10
}
```

Recommended defaults:

```text
page = 1
limit = 10
maximum limit = 100
```

For large conversation histories, cursor-based pagination should be used.

The backend must validate and cap pagination values to prevent expensive requests.

---

# 20. API Rate Limiting

Rate limiting should protect resource-intensive endpoints.

Recommended approach:

| Endpoint Category | Rate Limit Strategy |
|---|---|
| Login | Strict per-IP and account-based limits |
| Registration | Strict per-IP limit |
| AI chat | Per-user and per-IP limits |
| Recommendations | Per-user limits |
| Public course browsing | General API limits |
| Admin APIs | Authenticated limits |

AI requests should have additional cost controls, input-size limits and provider timeouts.

Rate-limit configuration should be adjustable through environment variables.

---

# 21. Frontend API Integration

The frontend should use Axios through a central API client.

Recommended file:

```text
client/src/services/api.js
```

Example implementation:

```js
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 30000
});

export default api;
```

Example chat service:

```js
import api from "./api";

export const sendChatMessage = async (
  conversationId,
  payload
) => {
  const response = await api.post(
    `/chat/${conversationId}/messages`,
    payload
  );

  return response.data;
};
```

Example course service:

```js
import api from "./api";

export const getCourses = async (params = {}) => {
  const response = await api.get("/courses", {
    params
  });

  return response.data;
};
```

Frontend components should call service functions instead of directly writing Axios requests everywhere.

---

# 22. Backend API Structure

The backend should organise API routes by feature.

```text
server/src/
│
├── routes/
│   ├── auth.routes.js
│   ├── user.routes.js
│   ├── course.routes.js
│   ├── provider.routes.js
│   ├── offering.routes.js
│   ├── outcome.routes.js
│   ├── source.routes.js
│   ├── chat.routes.js
│   ├── recommendation.routes.js
│   ├── pathway.routes.js
│   ├── counsellor.routes.js
│   ├── feedback.routes.js
│   └── analytics.routes.js
│
├── controllers/
│
├── services/
│
├── middleware/
│
├── validators/
│
└── app.js
```

The route should call a controller, the controller should call the relevant service, and the service should handle business logic and database operations.

Gemini calls must be implemented inside the backend AI service.

---

# 23. API Error Handling

The backend must use centralised error handling.

## 23.1 Validation Errors

```json
{
  "success": false,
  "message": "Invalid input",
  "error": {
    "code": "VALIDATION_ERROR",
    "details": [
      {
        "field": "email",
        "message": "Invalid email address"
      }
    ]
  }
}
```

## 23.2 Authentication Errors

```json
{
  "success": false,
  "message": "Authentication required",
  "error": {
    "code": "UNAUTHORIZED"
  }
}
```

## 23.3 Permission Errors

```json
{
  "success": false,
  "message": "You do not have permission to perform this action",
  "error": {
    "code": "FORBIDDEN"
  }
}
```

## 23.4 Resource Not Found

```json
{
  "success": false,
  "message": "Course not found",
  "error": {
    "code": "RESOURCE_NOT_FOUND"
  }
}
```

## 23.5 AI Service Error

```json
{
  "success": false,
  "message": "AI counselling is temporarily unavailable",
  "error": {
    "code": "AI_PROVIDER_ERROR"
  }
}
```

Error messages must be user-friendly, while detailed diagnostic information should be recorded only in secure server logs.

---

# 24. API Environment Variables

The backend will use:

```env
PORT=5000
NODE_ENV=development

CLIENT_URL=http://localhost:5173

MONGODB_URI=your_mongodb_connection_string

GEMINI_API_KEY=your_gemini_api_key

JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=1d

COOKIE_SECRET=your_cookie_secret
```

Frontend:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

Production values will be configured through Vercel and Render environment settings.

Only non-secret frontend configuration should use the `VITE_` prefix.

---

# 25. Complete API Endpoint Summary

## Authentication

| Method | Endpoint | Access |
|---|---|---|
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public |
| POST | `/auth/logout` | Authenticated |
| GET | `/auth/me` | Authenticated |

## Users and Profiles

| Method | Endpoint | Access |
|---|---|---|
| GET | `/users/me/profile` | Authenticated |
| PUT | `/users/me/profile` | Authenticated |
| PATCH | `/users/me/preferences` | Authenticated |

## Courses

| Method | Endpoint | Access |
|---|---|---|
| GET | `/courses` | Public |
| GET | `/courses/:courseId` | Public |
| POST | `/courses` | Admin |
| PATCH | `/courses/:courseId` | Admin |
| DELETE | `/courses/:courseId` | Admin |

## Providers and Offerings

| Method | Endpoint | Access |
|---|---|---|
| GET | `/providers` | Public |
| GET | `/providers/:providerId` | Public |
| POST | `/providers` | Admin |
| GET | `/offerings` | Public |
| POST | `/offerings` | Admin |

## Career Outcomes and Sources

| Method | Endpoint | Access |
|---|---|---|
| GET | `/outcomes` | Public, verified only |
| GET | `/outcomes/:outcomeId` | Public, verified only |
| POST | `/outcomes` | Admin |
| PATCH | `/outcomes/:outcomeId/verification` | Admin |
| GET | `/sources` | Public, published only |
| POST | `/sources` | Admin |
| PATCH | `/sources/:sourceId` | Admin |

## AI Counselling

| Method | Endpoint | Access |
|---|---|---|
| POST | `/chat/conversations` | Student / Parent |
| POST | `/chat/:conversationId/messages` | Conversation participant |
| GET | `/chat/:conversationId/messages` | Conversation participant |
| GET | `/chat/conversations` | Authenticated |
| PATCH | `/chat/conversations/:conversationId/complete` | Conversation participant |

## Recommendations and Career Pathways

| Method | Endpoint | Access |
|---|---|---|
| POST | `/recommendations` | Student |
| GET | `/pathways/:courseId` | Public |

## Human Counselling

| Method | Endpoint | Access |
|---|---|---|
| POST | `/counsellors/requests` | Student / Parent |
| GET | `/counsellors/requests/my` | Student / Parent |
| GET | `/counsellors/requests/assigned` | Counsellor |
| PATCH | `/counsellors/requests/:requestId/assign` | Admin |
| PATCH | `/counsellors/requests/:requestId/status` | Assigned Counsellor / Admin |

## Feedback

| Method | Endpoint | Access |
|---|---|---|
| POST | `/feedback` | Student / Parent |
| PATCH | `/feedback/:feedbackId` | Feedback owner |

## Admin Analytics

| Method | Endpoint | Access |
|---|---|---|
| GET | `/admin/analytics/summary` | Admin |
| GET | `/admin/analytics/concerns` | Admin |
| GET | `/admin/analytics/locations` | Admin |
| GET | `/admin/analytics/sentiment` | Admin |
| GET | `/admin/analytics/course-interest` | Admin |

---

# 26. Implementation Priority

Not every API needs to be implemented at the beginning of the hackathon.

The recommended implementation order is:

## P0 – Essential APIs

- Authentication.
- Profile creation and retrieval.
- Course retrieval.
- Career outcome retrieval.
- Conversation creation.
- Send chat message.
- Get conversation history.
- Course recommendations.

## P1 – Important APIs

- Training provider discovery.
- Course offerings.
- Career pathway retrieval.
- Feedback submission.
- Human counsellor requests.
- Basic admin dashboard summary.
- Concern analytics.

## P2 – Advanced APIs

- Voice integration.
- Additional data management operations.
- Advanced sentiment analytics.
- Advanced location analytics.
- Extended administrative management.
- More sophisticated career recommendations.

The implementation must prioritise completing the complete AI counselling workflow before adding optional endpoints.

---

# 27. API Documentation Summary

SkillSaathi AI uses REST APIs to connect the React frontend with the Express backend.

The backend manages authentication, authorisation, request validation, business logic, MongoDB operations and Gemini API integration.

The API architecture separates responsibilities into authentication, profile management, career discovery, recommendations, AI counselling, human escalation, feedback and administrative analytics.

All API requests use a consistent response format and undergo server-side validation.

The AI counselling API retrieves career information from MongoDB before calling Gemini, ensuring that employment-related responses are grounded in available source-backed information.

This API architecture supports the initial hackathon MVP and can be extended as additional features are developed.

---

**Document:** `API_DOCUMENTATION.md`  
**Version:** 1.0  
**Project:** SkillSaathi AI  
**Next Document:** `RULES.md`