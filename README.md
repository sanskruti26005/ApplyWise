# ApplyWise – Smart Job Application & Follow-up Manager

ApplyWise is a MERN-stack web application designed to help job seekers organize job applications, track recruitment progress, manage follow-ups, and prepare professional follow-up emails from one dashboard.

It provides a centralized workspace for managing the job search process, from submitting an application to tracking interviews and following up with recruiters.

## Live Demo

- **Live Application:** https://apply-wise-phi.vercel.app
- **Backend API Health Check:** https://applywise-api-o2y9.onrender.com/api/health
- **GitHub Repository:** https://github.com/sanskruti26005/ApplyWise

**Deployment architecture:**
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## Features

### 1. User Authentication
- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected application and dashboard routes.

### 2. Job Application Management
- Add, view, edit, and delete job applications.
- Store company name, job role, location, job type, application date, job URL, contact email, and notes.
- Track recruitment statuses:
  - Applied
  - Assessment
  - Interview
  - Offer
  - Rejected

### 3. Dashboard
- View total applications.
- Track applications by recruitment status.
- Monitor offers received.
- View follow-ups that are due.

### 4. Search and Filtering
- Search applications by company, role, or location.
- Filter applications by recruitment status.

### 5. Follow-up Reminders
- Configure follow-up intervals from 1 to 90 days.
- Default follow-up interval: 7 days.
- View upcoming and overdue follow-ups.
- Mark an application as contacted.
- Track the last follow-up date and follow-up count.
- Calculate the next follow-up based on the application date or last contact date.

### 6. Follow-up Email Drafts
- Generate follow-up email drafts using application details.
- Edit the generated email subject and message.
- Copy the draft to the clipboard.
- Open a prefilled Gmail compose window.
- Emails are never sent automatically.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| API Communication | Axios |
| Development Tools | ESLint, npm, Git |
| Deployment | Vercel, Render |

## Application Architecture

ApplyWise follows a client-server architecture.

The React frontend communicates with the Express REST API using HTTP requests. The backend handles authentication, application management, validation, and database operations. MongoDB stores user and application information.

### Project Structure

```text
ApplyWise/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── AppLayout.jsx
│   │   ├── ApplicationForm.jsx
│   │   ├── EmailDraftModal.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── Applications.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   └── main.jsx
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── models/
│   │   │   ├── Application.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── applications.js
│   │   │   ├── auth.js
│   │   │   ├── dashboard.js
│   │   │   └── protected.js
│   │   ├── utils/
│   │   │   └── followUp.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── screenshot/
│   ├── login.png
│   ├── dashboard.png
│   ├── application.png
│   ├── email_draft.png
│   └── form.png
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB database (MongoDB Atlas or local MongoDB)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/sanskruti26005/ApplyWise.git
cd ApplyWise
```

### 2. Install frontend dependencies

From the project root:

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` directory.

Add the following configuration:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=1h
PORT=5050
CLIENT_URL=http://localhost:5173
```

Replace the placeholder values with your own configuration.

The frontend uses the following API URL by default:

```text
http://localhost:5050/api
```

For a different backend URL, configure the frontend environment variable:

```env
VITE_API_URL=http://localhost:5050/api
```

**Security note:** Never commit actual `.env` files or expose database credentials, passwords, or JWT secrets publicly. Use `.env.example` as a reference.

### 5. Start the backend

From the `server` directory:

```bash
npm run dev
```

The backend API will run at:

```text
http://localhost:5050
```

### 6. Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

Open the Vite development URL:

```text
http://localhost:5173
```

## API Documentation

### Base URL

```text
http://localhost:5050/api
```

### Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate a user |
| GET | `/auth/me` | Retrieve the authenticated user's profile |

### Application Routes

All application routes require authentication.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/applications` | Retrieve applications |
| POST | `/applications` | Create an application |
| GET | `/applications/:id` | Retrieve an application |
| PUT | `/applications/:id` | Update an application |
| DELETE | `/applications/:id` | Delete an application |
| PATCH | `/applications/:id/contacted` | Record a follow-up contact |

Search and filtering are supported through the `search` and `status` query parameters.

### Dashboard Route

| Method | Endpoint | Description |
|---|---|---|
| GET | `/dashboard/summary` | Retrieve application statistics and due follow-ups |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API availability |

Production health-check URL:

https://applywise-api-o2y9.onrender.com/api/health

## Security and Validation

- Passwords are hashed before storage using bcryptjs.
- JWT authentication protects private API routes.
- Application records are scoped to their respective authenticated users.
- Request payloads are validated.
- Follow-up intervals are restricted to 1–90 days.
- Environment variables are used for sensitive configuration.
- Server errors return generic client-facing messages.

## Testing and Verification

The following application workflows were manually tested:

- User registration and login.
- Creating, editing, and deleting applications.
- Dashboard statistics.
- Searching and filtering applications.
- Follow-up reminders.
- Marking applications as contacted.
- Persistence of application data after refreshing.
- Follow-up email generation and editing.
- Copying email drafts to the clipboard.
- Protected route access after signing out.

Additional development checks:

- Frontend production build completed successfully.
- ESLint checks completed successfully.
- Backend dependency security audit reported zero vulnerabilities at the time of testing.
- Local backend connection to MongoDB Atlas was verified.
- Live frontend and backend deployment was completed.

## Screenshots

### 1. Login Page

![ApplyWise Login](screenshot/login.png)

### 2. Dashboard

![ApplyWise Dashboard](screenshot/dashboard.png)

### 3. Application Management

![ApplyWise Applications](screenshot/application.png)

### 4. Follow-up Email Draft

![ApplyWise Email Draft](screenshot/email_draft.png)

## AI-Assisted Development and Code0 Usage

The Code0 VS Code extension was installed and authenticated as part of this assessment. Its capabilities were explored during the development workflow.

The following activities describe the actual Code0 experience:

### Activity 1 – Extension Installation and Authentication
- Installed the Code0 VS Code extension.
- Completed the authentication process.
- Explored the extension interface and available development assistance features.

**Outcome:** Code0 was installed and authenticated successfully.

### Activity 2 – Project Exploration
- Explored the ApplyWise project structure while evaluating Code0's project-understanding capabilities.
- Reviewed the frontend and backend organization.

**Outcome:** Gained familiarity with the project structure and identified areas requiring review.

### Activity 3 – OpenRouter Provider Configuration
- Attempted to configure OpenRouter as an AI provider in Code0.
- Encountered a malformed tool-call JSON error (`EOF while parsing an object`).

**Outcome:** Provider integration was unsuccessful due to the configuration/tool-call error.

### Activity 4 – GitHub Copilot CLI Provider Troubleshooting
- Attempted to configure the GitHub Copilot CLI provider.
- Encountered a 403 authorization error.

**Outcome:** The provider could not be connected successfully.

### Activity 5 – Independent Development and Verification
- Continued working on the application and independently reviewed the implementation.
- Ran the application and manually tested the main workflows.
- Verified authentication, application management, dashboard statistics, follow-up reminders, and email draft functionality.

**Outcome:** The main application workflows were independently tested.

**Transparency note:** Code0 was installed, authenticated, and explored, but provider configuration attempts were unsuccessful. The application features and tests are not falsely attributed to Code0-generated code. Any AI assistance used outside Code0 is not represented as Code0 usage.

## Known Limitations

- Follow-up reminders are displayed within the application; external automated notifications are not implemented.
- Follow-up emails are generated as editable drafts and are not automatically sent.
- The application currently uses a basic JWT authentication flow suitable for this project demonstration.
- The free Render backend may take some time to respond after periods of inactivity.

## Future Improvements

- Interview scheduling and calendar integration.
- Advanced job application analytics.
- Automated reminder notifications.
- Resume and job description management.
- Additional authentication and security enhancements.
- Improved monitoring and performance optimization.

## Repository and Deployment

- **GitHub:** https://github.com/sanskruti26005/ApplyWise
- **Live Application:** https://apply-wise-phi.vercel.app
- **Backend API Health Check:** https://applywise-api-o2y9.onrender.com/api/health

---

**ApplyWise – Keep your job search organized, consistent, and on track.**