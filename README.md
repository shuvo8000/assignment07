# KeenKeeper 🌿

> Keep Your Friendships Alive

## Description

KeenKeeper is a friendship relationship manager that helps you stay in touch with the people who matter most. Track your connections, log interactions, and get notified before friendships slip away.

## Technologies Used

- **React.js** — UI framework
- **React Router DOM** — Client-side routing
- **Tailwind CSS** — Utility-first styling
- **Recharts** — Analytics pie chart
- **Lucide React** — Icon library
- **Vite** — Build tool

## Key Features

1. **Friend Dashboard** — View all friends in a 4-column grid with status-colored cards (Overdue / Almost Due / On Track)
2. **Quick Check-In** — Log Call, Text, or Video interactions directly from a friend's detail page with toast notifications
3. **Timeline & Analytics** — Browse your full interaction history with type filters, and view a pie chart breakdown of your interaction habits

## Getting Started

```bash
npm install
npm run dev
```

## Folder Structure

```
keenkeeper/
├── index.html
├── vite.config.js
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── FriendCard.jsx
    │   └── Toast.jsx
    ├── pages/
    │   ├── Home.jsx
    │   ├── FriendDetail.jsx
    │   ├── Timeline.jsx
    │   ├── Stats.jsx
    │   └── NotFound.jsx
    └── data/
        └── friends.json
```
