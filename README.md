# React + Vite + Tailwind CSS Project Setup

A scalable React application setup with Tailwind CSS, Axios interceptors, and Private/Public route management.

## Features

- ⚛️ **React 19** with Vite for fast development
- 🎨 **Tailwind CSS** with extended color palette and custom configuration
- 🔐 **Private & Public Routes** - Scalable routing with authentication guards
- 🌐 **Axios Interceptors** - Request/Response interceptors for API calls
- 🎯 **Scalable Architecture** - Well-organized folder structure

## Project Structure

```
src/
├── components/          # Reusable components
│   └── Layout/         # Layout components
├── config/             # Configuration files
│   └── axios.js        # Axios instance with interceptors
├── pages/              # Page components
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── Profile.jsx
│   └── NotFound.jsx
├── routes/             # Route configuration
│   ├── PrivateRoute.jsx
│   ├── PublicRoute.jsx
│   └── index.jsx
└── utils/              # Utility functions
    └── auth.js         # Authentication helpers
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Update the `.env` file with your API base URL:
```
VITE_API_BASE_URL=http://localhost:3000/api
```

## Development

Start the development server:
```bash
npm run dev
```

## Build

Build for production:
```bash
npm run build
```

## Tailwind CSS Configuration

The project includes a comprehensive Tailwind configuration with extended colors:

- **Primary Colors** - Blue palette (50-950)
- **Secondary Colors** - Gray palette (50-950)
- **Success Colors** - Green palette (50-950)
- **Danger Colors** - Red palette (50-950)
- **Warning Colors** - Yellow/Orange palette (50-950)

All colors are available for both `text-`, `bg-`, and `border-` utilities.

Example usage:
```jsx
<div className="bg-primary-500 text-white">
  Primary background
</div>
```

## Axios Interceptors

The axios instance is configured with:

### Request Interceptor
- Automatically adds Authorization header with Bearer token
- Token is retrieved from localStorage

### Response Interceptor
- Handles 401 errors (unauthorized) - redirects to login
- Handles 403 errors (forbidden)
- Handles 404 errors (not found)
- Handles 500 errors (server error)
- Handles network errors

## Routing

### Private Routes
Protected routes that require authentication. If user is not authenticated, they are redirected to `/login`.

### Public Routes
Routes accessible without authentication. If user is already authenticated, they are redirected to home.

### Adding New Routes

Edit `src/routes/index.jsx` to add new routes:

```jsx
{
  path: '/new-route',
  element: (
    <PrivateRoute>
      <NewComponent />
    </PrivateRoute>
  ),
}
```

## Authentication

Authentication utilities are available in `src/utils/auth.js`:

- `getToken()` - Get authentication token
- `setToken(token)` - Set authentication token
- `removeToken()` - Remove authentication token
- `getUser()` - Get user data
- `setUser(user)` - Set user data
- `isAuthenticated()` - Check if user is authenticated
- `logout()` - Clear all auth data

## Customization

### Adding New Colors

Edit `tailwind.config.js` to add custom colors:

```js
colors: {
  custom: {
    500: '#your-color',
    // ... more shades
  }
}
```

### Modifying Interceptors

Edit `src/config/axios.js` to customize request/response handling.

## License

MIT
