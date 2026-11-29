# 🎯 Interview Prep --- AI-Powered Interview Preparation Platform

**Prepare smarter. Practice confidently. Improve with actionable AI
feedback.**

Interview Prep is a full-stack, AI-powered interview preparation
platform that helps candidates understand how well their resume aligns
with a target role, practice personalized interview questions, and
evaluate their answers with structured feedback.

Users can upload a resume, review an AI-generated resume analysis,
answer role-relevant technical and behavioral questions at their own
pace, and download detailed reports. The platform is built as a
**monorepo**, containerized with Docker, automated with GitHub Actions,
and deployed on **AWS EC2**.

------------------------------------------------------------------------

## ✨ Highlights

-   📄 **AI Resume Analysis** --- evaluate ATS readiness, strengths,
    weaknesses, skills, and improvement opportunities.
-   🧠 **Personalized Interview Questions** --- generate 10
    resume-informed questions across technical and behavioral categories
    and easy, medium, and hard difficulty levels.
-   ✍️ **Flexible Answering** --- answer one question, a few questions,
    or all 10 using text; voice interaction is not part of this product.
-   📊 **Answer Evaluation** --- receive structured feedback and scores
    for technical, communication, and behavioral performance.
-   📥 **Downloadable Reports** --- download the resume analysis and
    interview feedback reports.
-   👤 **Profile Management** --- update profile details such as name,
    email, role/designation, and password.
-   🔁 **Resilient LLM Integration** --- LLM gateway with provider
    fallback, retry-with-backoff handling, and AI response validation
    and cleanup.
-   🐳 **Containerized Deployment** --- frontend and backend Dockerized,
    with CI/CD automation through GitHub Actions and deployment to AWS
    EC2.

------------------------------------------------------------------------

## 🚀 What the Platform Does

### 1. Resume Analysis

A user uploads a resume. The backend extracts the resume content and
stores the relevant text in MongoDB. The application then sends the
resume context to the configured LLM through a carefully designed
prompt.

The AI acts as an experienced resume and interview assistant and returns
a structured analysis containing:

-   **ATS-friendliness assessment and score**
-   **Resume strengths**
-   **Weak points and missing information**
-   **Detected skills and skill categories**
-   **Relevant or matching skills for the user's intended role**
-   **Actionable recommendations** to improve clarity, relevance, and
    impact

The analysis is presented in the frontend and can be downloaded as a
report.

### 2. Personalized Interview Question Generation

Based on the user's resume, the AI generates **10 personalized interview
questions**.

Questions are organized around:

-   **Question type:** Technical and behavioral
-   **Difficulty:** Easy, medium, and hard

The generated questions are displayed in the frontend. Users can choose
how many they want to attempt: a single question, a few questions, or
all 10. Answers are submitted as text; the platform does not require
voice recording or voice-based responses.

### 3. Interview Answer Evaluation & Feedback

The backend sends the questions and the answers provided by the user to
the configured LLM for evaluation.

The AI generates structured feedback, including:

-   Technical knowledge assessment and score
-   Communication skills assessment and score
-   Behavioral answer assessment and score
-   Strengths demonstrated in the answers
-   Weaknesses and areas that need improvement
-   Practical recommendations for future interview preparation

The feedback report is displayed to the user and can be downloaded.
Evaluation is based on the questions the user actually answered; users
do not have to complete all 10 questions.

### 4. User Profile Management

Users can manage their account and professional profile, including:

-   Updating their name and email
-   Updating their professional role or designation (for example,
    changing a profile from a MERN Stack Developer focus to a Full Stack
    Developer focus)
-   Updating their password

------------------------------------------------------------------------

## 🛡️ LLM Reliability & Response Quality

LLM responses can fail, arrive in an unexpected format, or contain extra
content. The backend includes reliability mechanisms to make AI-powered
features more predictable.

### LLM Gateway & Provider Fallback

AI requests are routed through an LLM Gateway rather than coupling
application logic directly to a single provider. If the primary LLM
provider fails, the gateway can attempt a configured fallback provider.

This helps reduce dependency on a single model provider and improves
service resilience. Actual fallback behavior depends on the providers
and configuration enabled in the deployment.

### Retry with Exponential Backoff

Transient failures, such as temporary provider unavailability or rate
limiting, may be recoverable. Instead of immediately asking the user to
retry, the backend can retry the request automatically using increasing
delays.

Example retry schedule:

  Attempt          Delay before retry
  -------------- --------------------
  First retry                1 second
  Second retry              2 seconds
  Third retry               4 seconds

The retry policy is bounded. If the configured attempts are exhausted,
the application returns a controlled error so the frontend can inform
the user and offer another attempt.

### AI Output Validation & Cleaning

LLM output is not blindly trusted. The backend validates responses
before using them in the application.

For example, when the application requests exactly 10 interview
questions, the response is checked to ensure it contains the expected
number and structure of questions. Unexpected or malformed output can be
rejected or handled through the application's validation path.

The backend also cleans formatting noise---such as unwanted Markdown
markers, hashes, slashes, or other artifacts---so the frontend receives
cleaner, more consistent content.

> **Note:** LLM output validation improves format and structure
> reliability; it does not guarantee that every AI-generated statement
> is factually correct. AI-generated analysis should be treated as
> assistance, not as a definitive hiring or ATS decision.

------------------------------------------------------------------------

## 🧰 Tech Stack

  -----------------------------------------------------------------------
  Area                                Technologies
  ----------------------------------- -----------------------------------
  Frontend                            React.js, JavaScript, Context API

  Frontend state & lifecycle          `useState`, `useEffect`, `useRef`,
                                      state lifting

  Backend                             Node.js, Express.js

  Database                            MongoDB

  AI integration                      Gemini API and/or other providers
                                      configured through the LLM Gateway

  HTTP client & token handling        Axios, Axios interceptors

  Authentication                      Access/refresh token flow, refresh
                                      token rotation

  Containerization                    Docker

  CI/CD                               GitHub Actions

  Cloud deployment                    AWS EC2

  Repository structure                Monorepo
  -----------------------------------------------------------------------

*Only list the AI providers and libraries that are enabled in the
version of the project you publish.*

------------------------------------------------------------------------

## 🏗️ Architecture Overview

``` text
                         ┌──────────────────────────┐
                         │        User              │
                         │ Resume • Answers • Profile│
                         └────────────┬─────────────┘
                                      │
                                      ▼
                         ┌──────────────────────────┐
                         │       React Frontend     │
                         │ Context API • Hooks      │
                         │ Axios • Axios Interceptors│
                         └────────────┬─────────────┘
                                      │ HTTP/API
                                      ▼
                         ┌──────────────────────────┐
                         │    Node.js + Express     │
                         │ Authentication & APIs    │
                         │ Business Logic           │
                         └───────┬───────────┬──────┘
                                 │           │
                                 ▼           ▼
                       ┌──────────────┐  ┌────────────────────┐
                       │   MongoDB    │  │     LLM Gateway    │
                       │ User & app   │  │ Prompt Engineering │
                       │ data         │  │ Retry + Fallback   │
                       └──────────────┘  │ Validate + Clean   │
                                         └─────────┬──────────┘
                                                   │
                                      ┌────────────┴────────────┐
                                      ▼                         ▼
                               ┌────────────┐            ┌────────────┐
                               │ Primary LLM│            │ Fallback LLM│
                               │ Provider   │            │ Provider    │
                               └────────────┘            └────────────┘

                    Dockerized services • GitHub Actions CI/CD
                                      │
                                      ▼
                                  AWS EC2
```

------------------------------------------------------------------------

## 🔐 Authentication & Session Handling

The application includes an access-token and refresh-token
authentication flow.

-   Refresh token rotation is implemented to renew sessions securely.
-   Axios interceptors handle authentication-related API responses on
    the frontend.
-   When an access token expires, the interceptor can coordinate a
    refresh request and retry the original request after successful
    token renewal.
-   Authentication and profile operations are handled through backend
    APIs.

Production deployments should keep secrets in environment variables or a
secrets manager, use HTTPS, and apply appropriate cookie, CORS, and
token-storage settings.

------------------------------------------------------------------------

## ⚛️ Frontend Engineering

The React frontend uses:

-   **Context API** for shared application state
-   **`useState`** for component-level state
-   **`useEffect`** for side effects and data synchronization
-   **`useRef`** for persistent references where needed
-   **Lifting State Up** to share state between related components
-   **Axios interceptors** for centralized API and token-refresh
    handling

The interface supports the resume-analysis flow, question-by-question
answering, feedback presentation, report downloads, and profile
management.

------------------------------------------------------------------------

## 🐳 Docker, CI/CD & Deployment

The application is organized as a monorepo, with frontend and backend
services containerized separately.

-   Dockerfiles are used to build the frontend and backend images.
-   GitHub Actions automates the configured CI/CD workflow.
-   The application is deployed on an AWS EC2 instance.
-   Containerized services make the deployment process more consistent
    across environments.

**Deployment flow:**

``` text
Code Push
   │
   ▼
GitHub Repository
   │
   ▼
GitHub Actions Workflow
   │
   ├── Build / Validate
   ├── Build Docker Images
   └── Publish / Deploy (as configured)
             │
             ▼
          AWS EC2
             │
             ▼
     Running Application
```

------------------------------------------------------------------------

## 📁 Monorepo Structure

The exact folder names may differ in your repository. A typical layout
is:

``` text
interview-prep/
├── interviewprep-frontend/
│   ├── src/
│   ├── public/
│   └── Dockerfile
│
├── interviewprep-backend/
│   ├── src/
│   └── Dockerfile
│
├── .github/
│   └── workflows/
│
├── docker-compose.prod.yml
├── .gitignore
└── README.md
```

------------------------------------------------------------------------

## ⚙️ Getting Started

Follow these steps to run the project locally. Update the commands if
your actual monorepo uses different folder names or package scripts.

### Prerequisites

-   Node.js and npm
-   MongoDB instance (local or MongoDB Atlas)
-   Docker and Docker Compose (for containerized execution)
-   API key(s) for the LLM provider(s) configured in your backend

### 1. Clone the repository

``` bash
git clone <https://github.com/MalikHassan49/InterviewPrep.git>
cd interview-prep
```

### 2. Configure environment variables

Create the required environment files for the frontend and backend,
based on the variables read by your source code.

Example backend configuration (replace names with the exact variables
used in your implementation):

``` env
PORT=
NODE_ENV=

ACCESS_TOKEN_SECRET=
ACCESS_TOKEN_EXPIRY=

REFRESH_TOKEN_SECRET=
REFRESH_TOKEN_EXPIRY=

MONGODB_URI=
CORS_ORIGIN=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

GEMINI_API_KEY=

# Configure provider names, model names, retry limits,
# and fallback order according to your LLM Gateway implementation.
```

Example frontend configuration:

``` env
VITE_API_BASE_URL=<YOUR_BACKEND_API_URL>
```

**Important:** These are illustrative placeholders, not a guaranteed
copy of the project's exact environment variable names. Check the
backend configuration and frontend API client before running the
application. Never commit real API keys, database credentials, token
secrets, or production environment files.

### 3. Install dependencies

``` bash
cd interviewprep-backend
npm install

cd ../interviewprep-frontend
npm install
```

### 4. Run the backend and frontend

Use the scripts defined in each package's `package.json`. For example:

``` bash
# Terminal 1
cd interviewprep-backend
npm run dev
```

``` bash
# Terminal 2
cd interviewprep-frontend
npm run dev
```

### 5. Run with Docker

If your repository includes a configured Compose file:

``` bash
docker compose up --build
```

Stop the containers with:

``` bash
docker compose down
```

------------------------------------------------------------------------

## 🧭 Typical User Journey

1.  Register or sign in.
2.  Upload a resume.
3.  Review the AI-generated resume analysis and ATS-readiness score.
4.  Review the 10 personalized technical and behavioral questions.
5.  Answer any number of questions using text.
6.  Submit the answered questions for AI evaluation.
7.  Review scores, strengths, weaknesses, and recommendations.
8.  Download the resume analysis and interview feedback reports.
9.  Update profile information whenever needed.

------------------------------------------------------------------------

## 🔮 Potential Future Improvements

-   Target-job description matching for more precise resume-to-role
    analysis
-   More detailed progress tracking across practice sessions
-   Saved interview history and comparison between attempts
-   Additional export formats and report customization
-   More configurable LLM providers and evaluation rubrics

------------------------------------------------------------------------

## 👨‍💻 Project Focus

This project demonstrates practical full-stack engineering beyond basic
CRUD operations, including:

-   Building a React and Node.js application in a monorepo
-   Designing AI-powered workflows with prompt engineering
-   Integrating LLMs behind a gateway abstraction
-   Handling provider failures with fallback and bounded retries
-   Validating and cleaning model-generated output
-   Implementing refresh token rotation and Axios interceptor flows
-   Managing shared React state with Context API and state lifting
-   Containerizing services with Docker
-   Automating delivery through GitHub Actions
-   Deploying a full-stack application to AWS EC2

------------------------------------------------------------------------

## 📌 Disclaimer

Interview Prep is an AI-assisted practice and resume-improvement tool.
ATS scores, skill matching, generated questions, and answer evaluations
are estimates produced by configured AI models. They are intended to
support preparation and should not be interpreted as guaranteed hiring
outcomes or official ATS results.

------------------------------------------------------------------------

**Built to help candidates turn preparation into progress. 🚀**
