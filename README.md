# Student Management System - Frontend

A responsive React frontend for administering student records. It provides administrator authentication, dashboard analytics, student CRUD operations, course summaries, reports, and account settings.

## Features

- Secure administrator login and session handling
- Dashboard with total, Java, Python, and other-course student counts
- Recent-student and course-wise enrollment summaries
- Student registration, editing, details, searching, filtering, and deletion
- Course management view with links to filtered student lists
- Course report table with CSV export
- Administrator profile and password updates
- Protected routes that redirect unauthenticated users to login
- Bootstrap-based responsive interface and toast notifications

## Technology Stack

| Category | Technology |
| --- | --- |
| UI framework | React 19 |
| Build tool | Vite 8 |
| Routing | React Router 7 |
| HTTP client | Axios |
| UI components | React Bootstrap 2 and Bootstrap 5 |
| Icons | React Icons |
| Notifications | React Toastify |

## Prerequisites

- Node.js 20.19 or newer, or Node.js 22.12 or newer
- npm
- A running backend API at `http://localhost:8080/api` by default

The backend must provide the authentication, student, course, and report endpoints documented below.

## Installation

```bash
npm install
```

## Environment Configuration

Create a `.env` file in the project root when the backend API is not available at the default URL:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

Restart the Vite development server after changing environment variables.

## Running the Application

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite, usually:

```text
http://localhost:5173
```

Make sure the backend is running and accessible before signing in.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally |

## Application Routes

| Route | Description | Access |
| --- | --- | --- |
| `/login` | Administrator sign-in | Public |
| `/dashboard` | Enrollment overview and quick actions | Protected |
| `/students` | Student list, search, filtering, sorting, and pagination | Protected |
| `/students/add` | Register a new student | Protected |
| `/students/edit/:id` | Edit an existing student | Protected |
| `/students/:id` | Student details | Protected |
| `/courses` | Course summaries and student counts | Protected |
| `/reports` | Course report and CSV export | Protected |
| `/settings` | Profile and password settings | Protected |
| `*` | Not-found page | Protected |

## Authentication

The application stores the bearer access token in `sessionStorage` under `sms_access_token`.

- Login is performed through `POST /auth/login`.
- The current profile is loaded through `GET /auth/me`.
- Axios sends the token as `Authorization: Bearer <token>`.
- A `401` response removes the session and redirects the application to login.
- Signing out removes the token from session storage.

Because the token is stored in session storage, the session ends when the browser tab session ends.

## Backend API Contract

The frontend sends requests to `VITE_API_BASE_URL` or the default `http://localhost:8080/api`.

### Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/auth/login` | Authenticate and return `accessToken` and `user` |
| `GET` | `/auth/me` | Get the authenticated administrator profile |
| `PUT` | `/auth/me` | Update display name and email |
| `PUT` | `/auth/password` | Change the administrator password |

### Students

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/students` | Get paginated students |
| `POST` | `/students` | Create a student |
| `GET` | `/students/:id` | Get student details |
| `PUT` | `/students/:id` | Update a student |
| `DELETE` | `/students/:id` | Delete a student |
| `GET` | `/students/search?name=<name>` | Search students by name |
| `GET` | `/students/course/:course` | Filter students by course |

Student list requests support `page`, `size`, `sortBy`, and `direction` query parameters.

### Courses and Reports

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/courses` | Get course names and student counts |
| `GET` | `/reports/summary` | Get dashboard and report summary data |

## Student Validation

The frontend validates student form data as follows:

- Name is required
- Email must be present and use a valid email format
- Mobile number must contain exactly 10 digits
- Course is required
- Joining date is required

The password settings screen requires at least 12 characters for a new password.

## Project Structure

```text
SMSFrontEnd/
├── public/                 # Static public assets
├── src/
│   ├── assets/             # Images and bundled assets
│   ├── components/         # Shared layout, table, dialog, and loading components
│   ├── context/            # Authentication context
│   ├── hooks/              # Reusable application hooks
│   ├── pages/              # Route-level application pages
│   ├── services/           # Axios client and backend API services
│   ├── utils/              # Validation and error helpers
│   ├── App.jsx             # Application routes and layout
│   ├── App.css             # Component and page styles
│   ├── index.css           # Global styles
│   └── main.jsx            # React entry point
├── index.html
├── package.json
└── vite.config.js
```

## Production Build

Build the application:

```bash
npm run build
```

The deployable static files are generated in `dist/`.

For deployment on a host that supports React Router, configure the server to rewrite unmatched routes to `index.html` so direct visits to routes such as `/students` and `/dashboard` work correctly.
