# Blood Donor Finder

A React app for browsing blood donors. Filter by blood group, search by city, sort the list, and send a help request to donors who are available.

This is a front-end prototype. The donor list is sample data defined in `src/App.js`, and "Request Help" shows a confirmation message instead of contacting anyone. There is no backend or database yet.

## Features

- Filter donors by blood group (A+, A-, B+, B-, AB+, AB-, O+, O-)
- Search by city, case-insensitive
- Sort by name, city, or availability
- Summary cards for total and available donors
- "Request Help" button, disabled for donors who are not available
- Empty state when no donor matches the filters

## Tech stack

React 19, Create React App, plain CSS, React Testing Library and Jest.

## Running locally

Requirements: Node.js 18+.

```bash
npm install
npm start
```

Open http://localhost:3000.

## Tests

```bash
npm test
```

The tests cover the initial list and stats, blood group filtering, case-insensitive city search, the empty state, name sorting, disabled buttons for unavailable donors, and the help request confirmation.

## Ideas for next steps

- Donor registration form and a backend API with a database
- Real request flow (email or SMS) instead of the confirmation message
- Location-based search
