# Solara Health — Set Password Portal

A React-based password setup portal for Solara Health (Keptide) members. Users receive a temporary password link and use this app to set a new password before accessing the member portal.

## Features

- **Password change flow** — Secure password setup via email and temporary password URL parameters
- **Password validation** — Minimum length and confirm-password matching
- **API integration** — Connects to the Solara Health whitelabel panel API
- **Toast notifications** — Success and error feedback via react-hot-toast
- **Responsive UI** — Styled components with show/hide password toggles

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Create React App (react-scripts) | Build tooling |
| React Router v6 | Client-side routing (`/setpassword/:id/:temp_pass`) |
| Axios | HTTP client for API calls |
| Styled Components | Component styling |
| React Hot Toast | Notifications |
| React Icons | UI icons |
| Moment.js | Date handling |

## Prerequisites

- **Node.js** 18 or higher
- **npm** (comes with Node.js)

## Getting Started

### Clone

```bash
git clone https://github.com/shiv-dev-01/solarahealth_password_Code.git
cd solarahealth_password_Code
```

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm start
```

The app runs at [http://localhost:3000/setpassword](http://localhost:3000/setpassword).

## Available Scripts

| Script | Description |
|---|---|
| `npm start` | Start development server |
| `npm run build` | Create production build in `build/` |
| `npm test` | Run test suite |
| `npm run eject` | Eject from Create React App (irreversible) |

## Project Structure

```
setpassword_code-main-solarahealth/
├── public/              # Static assets and index.html
├── src/
│   ├── common/          # Shared UI (Navbar, Loading, notifications)
│   ├── components/      # Reusable components
│   ├── constants/       # Layout configs and images
│   ├── containers/      # Feature containers (address, chat)
│   ├── context/         # React context providers
│   ├── pages/           # Page components (ChangePasswordScreen, etc.)
│   ├── reducer/         # State reducers
│   ├── utils/           # Constants, hooks, helpers
│   ├── App.js           # Root component and routes
│   └── index.js         # Entry point
├── package.json
└── README.md
```

## API Configuration

Base URL is defined in `src/utils/Constant.js`:

```
https://panel.whitelabelmd.com/solarahealth/api/
```

Key endpoints include:

- `password_change_new` — Set new password (used by ChangePasswordScreen)
- `user_login`, `forgot_password`, `change_password`, `reset_password`
- `get_user_cart_products`, `update_order_contact_and_address`
- And other member portal API routes

## Production Build

```bash
npm run build
```

Output is written to the `build/` directory. Deploy with homepage path `/setpassword/` (configured in `package.json`).
