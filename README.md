# Campus Event Management System — RepoRevive Starter Project

## 1. Project Introduction

The **Campus Event Management System** is a centralized React web application starter repository built for the **RepoRevive 90-minute development challenge**.

This starter repository provides the foundational routing, page skeletons, sample college event data, and stubbed service functions. Several core features are intentionally left incomplete with `TODO` comments so participants can collaborate and implement them within the 90-minute sprint.

---

## 2. Problem Statement

College event information is currently scattered across WhatsApp groups, social media platforms, and physical notice boards. Because there is no single unified platform, students frequently miss technical symposiums, workshops, hackathons, cultural nights, sports tournaments, and entrepreneurship activities.

---

## 3. Project Objectives

- Centralize all upcoming campus events in one accessible web application.
- Allow students to browse, search, and filter events by category.
- Provide clear event details including schedule, venue, organizer, and seat availability.
- Enable students to register for events and view their registration records.
- Provide event organizers with an overview dashboard and a form to publish new events.
- Persist events and registrations locally in the browser using `localStorage` without requiring a backend server.

---

## 4. Target Users

- **Students:** Browse upcoming campus events, search/filter by interest, view event details, submit registrations, and track their registered events.
- **Event Organizers (Clubs & Departments):** View total events and registration counts, monitor event capacity, and create new campus events.

---

## 5. Technology Stack

- **React** (UI components and state management)
- **Vite** (Development server and production bundler)
- **JavaScript (ES6+)**
- **CSS** (Minimal starter stylesheet in `src/index.css`)
- **React Router (`react-router-dom`)** (Client-side multi-page navigation)
- **LocalStorage** (Browser-based data persistence)
- **Lucide React (`lucide-react`)** (Lightweight UI icons)

No backend or external API is required.

---

## 6. Installation and Setup

### Prerequisites
- Node.js (v18 or higher recommended)
- npm (comes with Node.js)

### Setup Steps
1. Clone or open the repository directory:
   ```bash
   git clone https://github.com/bhanu-teja1977/Campus-Event-Management.git
   cd Campus-Event-Management
   ```
2. Install project dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in the terminal (typically `http://localhost:5173`).

---

## 7. Commands to Run

| Command | Description |
| :--- | :--- |
| `npm install` | Install all required dependencies |
| `npm run dev` | Start the Vite development server with hot reload |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## 8. Folder Structure

```text
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── components/
    │   ├── EventCard.jsx          # Basic event card display
    │   ├── EventList.jsx          # Renders grid of EventCard items
    │   ├── Navbar.jsx             # Top navigation bar
    │   └── RegistrationForm.jsx   # Student registration form (placeholder submit)
    ├── data/
    │   └── events.js              # Sample college events, categories, and sample registrations
    ├── pages/
    │   ├── BrowseEvents.jsx       # Event catalog with search input and category dropdown
    │   ├── EventDetails.jsx       # Full details view for a single event
    │   ├── Home.jsx               # Home dashboard with categories and upcoming events
    │   ├── MyRegistrations.jsx    # List and details view of student registrations
    │   ├── OrganizerDashboard.jsx # Event stats, registration summary table, and create-event form
    │   └── Register.jsx           # Event registration page wrapper
    ├── services/
    │   └── storage.js             # LocalStorage helper stubs and TODOs
    ├── App.jsx                    # Route definitions and layout wrapper
    ├── main.jsx                   # React application entry point
    └── index.css                  # Minimal starter CSS
```

---

## 9. Architecture Explanation

The application follows a layered client-side React architecture:

1. **Routing Layer (`src/App.jsx`):** Uses `BrowserRouter` and `Routes` from `react-router-dom` to map URLs to page components inside a shared layout with `Navbar`.
2. **Page Layer (`src/pages/`):** Each route renders a dedicated page component that coordinates state and passes props to reusable UI components.
3. **Component Layer (`src/components/`):** Reusable building blocks (`Navbar`, `EventCard`, `EventList`, `RegistrationForm`) handle presentation and local form inputs.
4. **Data & Service Layer (`src/data/events.js` & `src/services/storage.js`):**
   - `events.js` holds the initial seed data (`sampleEvents`, `EVENT_CATEGORIES`, `sampleRegistrations`).
   - `storage.js` serves as the single data access layer. Currently, its functions return static sample data or placeholder responses. Participants should implement `localStorage` read/write operations in `storage.js` so all pages stay synchronized.

---

## 10. Description of Every Page

1. **Home Dashboard (`/`, `Home.jsx`)**
   - Displays the application name, introductory summary, quick navigation links, sample event categories, and a preview of upcoming event cards.
2. **Browse Events (`/events`, `BrowseEvents.jsx`)**
   - Displays all campus events using `EventList` along with a search input and category dropdown. Currently, search and category filters are not wired up.
3. **Event Details (`/events/:id`, `EventDetails.jsx`)**
   - Displays the selected event's full description, category, date, time, venue, organizer, capacity, static sample registration counts, and a link to register.
4. **Event Registration (`/register/:id` and `/register`, `Register.jsx`)**
   - Displays a summary of the selected event and renders `RegistrationForm` with fields for student name, email, roll number, department, and year of study.
5. **My Registrations (`/my-registrations`, `MyRegistrations.jsx`)**
   - Lists student registrations (currently seeded from `sampleRegistrations`), displays registration status, and provides a toggleable registration details panel.
6. **Organizer Dashboard (`/organizer`, `OrganizerDashboard.jsx`)**
   - Displays total sample events, total sample registrations, a summary table of events with registration counts and capacity, and a starter form layout for creating a new event.

---

## 11. Initial Features to Implement

Participants must complete the following incomplete functionalities marked with `TODO` comments in the codebase:

1. **Search Functionality (`BrowseEvents.jsx`):** Filter events dynamically by title, description, venue, or organizer as the user types in the search input.
2. **Category Filtering (`BrowseEvents.jsx`, `Home.jsx`):** Filter events based on the selected category dropdown, and optionally support clicking a category on Home to navigate to a pre-filtered Browse Events view.
3. **Event Registration Submission (`RegistrationForm.jsx`):** Process form submissions cleanly, update state, and display a confirmation state or navigate to `/my-registrations`.
4. **Registration Persistence (`storage.js`, `MyRegistrations.jsx`):** Store and load registrations using `localStorage` (`REGISTRATIONS_STORAGE_KEY`) so registrations survive page reloads.
5. **Duplicate Registration Prevention (`storage.js`, `RegistrationForm.jsx`):** Prevent a student (matching email or roll number) from registering twice for the same event, and prevent registration when an event is full.
6. **Dynamic Registration Counts (`storage.js`, `EventDetails.jsx`, `OrganizerDashboard.jsx`):** Calculate registered seats and remaining capacity dynamically from persisted registrations instead of static sample values.
7. **Organizer Event Creation (`storage.js`, `OrganizerDashboard.jsx`):** Save newly created events to `localStorage` (`EVENTS_STORAGE_KEY`), initialize storage with `sampleEvents` on first load, and update the UI immediately.
8. **Form Validation (`RegistrationForm.jsx`, `OrganizerDashboard.jsx`):** Validate required inputs, email formatting, roll number presence, valid dates, and positive numeric capacities with clear inline error messages.
9. **Empty and Error States (`EventList.jsx`, `EventDetails.jsx`, `Register.jsx`, `MyRegistrations.jsx`):** Display helpful messages and recovery links when searches return zero matches, an event ID is invalid, or no registrations exist.
10. **Complete Responsive Styling (`index.css`, `Navbar.jsx`):** Make all grids, tables, forms, and navigation responsive for mobile, tablet, and desktop viewports, and improve overall visual polish.

---

## 12. Event Data Structure

Each event object in `src/data/events.js` follows this schema:

```js
{
  id: "evt-1",
  title: "AI & Cloud Computing Symposium",
  description: "Full description of the event...",
  category: "Technical",
  date: "2026-03-15",
  time: "10:00 AM - 04:00 PM",
  venue: "Main Auditorium, Block A",
  organizer: "ACM Student Chapter",
  capacity: 150
}
```

Supported categories (`EVENT_CATEGORIES`):
- `Technical`
- `Workshop`
- `Hackathon`
- `Cultural`
- `Sports`
- `Entrepreneurship`

---

## 13. Registration Workflow

1. Student browses events on `/` or `/events` and clicks **View Details** on an event card.
2. On `/events/:id`, the student reviews the schedule, venue, organizer, and remaining capacity, then clicks **Register for Event**.
3. On `/register/:id`, the student fills out:
   - Student Name
   - Student Email
   - Roll Number
   - Department
   - Year of Study
4. On submission:
   - Validate all fields and show inline errors if invalid.
   - Check `isDuplicateRegistration(eventId, email, rollNumber)` and block if already registered.
   - Check if `capacity` is already reached.
   - Save the registration record to `localStorage` via `saveRegistration()`.
   - Show confirmation feedback and allow viewing the entry on `/my-registrations`.

---

## 14. Organizer Workflow

1. Organizer navigates to `/organizer`.
2. Reviews total events, total registrations, and the per-event registration summary table.
3. Fills out the **Create New Event** form (`title`, `description`, `category`, `date`, `time`, `venue`, `organizer`, `capacity`).
4. On submission:
   - Validate all fields (non-empty strings, valid date, positive integer capacity).
   - Generate a unique event ID (e.g., `evt-${Date.now()}`).
   - Persist the event to `localStorage` via `saveEvent()`.
   - Refresh the dashboard counts/table and ensure the new event appears on `/events` and `/`.

---

## 15. Functional Acceptance Criteria

- Typing in the search bar on `/events` filters the displayed event cards in real time.
- Selecting a category from the dropdown filters events to that category (and works together with search).
- Submitting the registration form with invalid or missing fields displays clear validation errors without saving.
- Submitting valid registration details saves the record to `localStorage`, persists across browser refreshes, and appears under **My Registrations**.
- Attempting to register again for the same event with the same email or roll number is blocked with an informative message.
- Event registration counts on **Event Details** and **Organizer Dashboard** update dynamically when new registrations are added.
- Creating a new event in **Organizer Dashboard** validates inputs, saves to `localStorage`, updates dashboard metrics, and makes the event visible on **Home** and **Browse Events**.
- **Home** displays only upcoming events and shows a live countdown for each; past events remain labeled as past in **Browse Events**, are not listed as upcoming, and cannot be registered for.
- Empty states (no search results, no registrations) and invalid route IDs (`/events/invalid-id`) display clear messages and navigation links.
- All pages are readable and usable on both desktop and mobile screen widths.

---

## 16. Suggested Development Order

1. **Data Persistence Layer (`src/services/storage.js`):** Implement `localStorage` initialization, reading, and writing for both events and registrations.
2. **Browse & Filter (`BrowseEvents.jsx`, `EventList.jsx`, `EventCard.jsx`):** Connect search and category filtering and add empty states.
3. **Registration Flow (`RegistrationForm.jsx`, `Register.jsx`, `MyRegistrations.jsx`, `EventDetails.jsx`):** Implement validation, duplicate prevention, persistence, and dynamic seat counts.
4. **Organizer Flow (`OrganizerDashboard.jsx`):** Connect event creation persistence, form validation, and live registration counts.
5. **UI & Responsive Polish (`index.css`, `Navbar.jsx`):** Add mobile navigation, responsive grid/table styles, and clear error/success states.

---

## 17. GitHub Collaboration Workflow

The codebase is organized so three team members can work in parallel with minimal merge conflicts:

- **Team Member 1 — Event Listing & Event Cards:**
  - Files: `src/pages/Home.jsx`, `src/pages/BrowseEvents.jsx`, `src/components/EventList.jsx`, `src/components/EventCard.jsx`
  - Focus: Search input filtering, category dropdown filtering, category quick-links, empty states.
- **Team Member 2 — Registration Functionality:**
  - Files: `src/services/storage.js` (registration methods), `src/components/RegistrationForm.jsx`, `src/pages/Register.jsx`, `src/pages/EventDetails.jsx`, `src/pages/MyRegistrations.jsx`
  - Focus: Form validation, `localStorage` persistence, duplicate prevention, dynamic seat counts, registration details view.
- **Team Member 3 — Organizer Dashboard & UI Improvements:**
  - Files: `src/services/storage.js` (event creation methods), `src/pages/OrganizerDashboard.jsx`, `src/components/Navbar.jsx`, `src/index.css`
  - Focus: Organizer event creation persistence, validation, dynamic summary stats, responsive layout and UI styling.

### Recommended Branching Steps
1. Create a feature branch from `main`:
   ```bash
   git checkout -b feat/event-filtering
   ```
2. Commit focused changes cleanly:
   ```bash
   git add .
   git commit -m "Implement search and category filtering on BrowseEvents"
   ```
3. Pull latest `main`, resolve any conflicts in `storage.js` or `index.css`, and open a Pull Request for team review.

---

## 18. Testing Instructions

Run the following manual verification checklist after implementing features:

1. **Application Boot & Navigation:**
   - Run `npm run dev` and verify all routes (`/`, `/events`, `/events/evt-1`, `/register/evt-1`, `/my-registrations`, `/organizer`) load without console errors.
2. **Search & Category Filtering:**
   - On `/events`, search for `"Hack"` and confirm matching events appear.
   - Select `"Workshop"` from the category dropdown and verify only Workshop events are shown.
   - Search for a non-existent term (e.g., `"zzzz"`) and confirm the empty state appears.
3. **Registration Validation & Persistence:**
   - Submit an empty registration form and verify validation messages appear.
   - Submit valid registration details, refresh the browser, and confirm the registration appears on `/my-registrations` and the registration count increments on `/events/:id` and `/organizer`.
   - Attempt to register again for the same event with the same email or roll number and verify duplicate prevention blocks it.
4. **Organizer Event Creation:**
   - Submit an incomplete event form on `/organizer` and confirm validation errors appear.
   - Create a valid event, refresh the browser, and verify the new event appears in the Organizer table and on `/events`.
5. **Production Build & Responsiveness:**
   - Run `npm run build` and ensure it completes with zero errors.
   - Inspect all pages at mobile (`375px`) and desktop (`1280px`) widths using browser DevTools.
