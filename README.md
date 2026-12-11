# Megamp – Battery Warranty Claims Dashboard

A clean, minimal web dashboard built for **Megamp** (a fictional battery manufacturing company) to help internal staff view customer battery warranty claims, filter and search records, and update claim statuses through the warranty workflow.

## Main Features

- **Dynamic Summary Cards:** Displays live counts for Total Claims, New, Inspection, Approved, and Rejected claims.
- **Claims Table:** Lists 15 fictional sample warranty claims with Claim Number, Serial Number, Battery Model, City, Claim Date, Status, and Action buttons.
- **Instant Search:** Filters claims in real time by Claim Number or Serial Number.
- **Status Filter:** Filters claims by status (`All Statuses`, `New`, `Inspection`, `Approved`, `Rejected`) and works together with the search bar.
- **Workflow Enforcement:**
  - `New` → `Inspection` via **Start Inspection**
  - `Inspection` → `Approved` or `Rejected` (with confirmation prompt before finalising)
  - `Approved` and `Rejected` are final statuses and cannot be modified further.
- **LocalStorage Persistence:** Saves status updates in browser `localStorage` so changes persist across page reloads.

## Technology Stack

- **HTML5** for page structure
- **CSS3** for responsive styling
- **Vanilla JavaScript** for application logic and DOM updates
- **Browser LocalStorage** for client-side state persistence

No external frameworks, build tools, or backend servers are required.

## Folder Structure

```text
Megamp_Software_Task/
├── index.html       # Main dashboard page
├── styles.css       # Layout and styling rules
├── app.js           # Sample data, search/filter, workflow logic, and LocalStorage
├── proposal.pdf     # One-page proposed backend architecture (PostgreSQL + REST API)
├── notes.txt        # Future improvements, limitations, and AI tool disclosure
└── README.md        # Project documentation
```

## How to Run the Project

1. Download or clone the project folder.
2. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, or Safari).

## Claim Status Workflow

```text
New  ──►  Inspection  ──►  Approved (Final)
                      └──► Rejected (Final)
```

- When a claim is updated, the summary cards and table refresh immediately and a confirmation message is shown above the table.

## Current Limitations

- **Frontend-only:** Uses static sample data and browser `localStorage` instead of a live backend database.
- **No Authentication:** There is no login screen or role-based access control in Part 1 (see `proposal.pdf` for the planned backend architecture).
- **Single-browser Persistence:** Updates saved in `localStorage` are local to the browser where they were made.
