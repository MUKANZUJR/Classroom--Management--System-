# Architecture & Design Patterns

This document outlines the architecture and design patterns used in the Classroom Management System frontend.

## 🏛️ Architecture Overview

### Layered Architecture

The application follows a layered architecture pattern:

```
┌─────────────────────────────────────────┐
│         Presentation Layer              │
│    (Pages, Components, Layouts)         │
├─────────────────────────────────────────┤
│         Business Logic Layer            │
│    (Contexts, Hooks, Utilities)         │
├─────────────────────────────────────────┤
│         Data Access Layer               │
│    (Services, API Client)               │
├─────────────────────────────────────────┤
│         External APIs                   │
│    (Backend REST API)                   │
└─────────────────────────────────────────┘
```

## 🎯 Design Patterns

### 1. Context API for State Management

**Pattern**: Provider Pattern + Observer Pattern

**Usage**:
```jsx
// In App.jsx
<AuthProvider>
  <ThemeProvider>
    <ToastProvider>
      <AppRoutes />
    </ToastProvider>
  </ThemeProvider>
</AuthProvider>
```

**Why**: Centralized state management without Redux complexity for medium-sized apps.

### 2. Custom Hooks

**Pattern**: Hook Extraction Pattern

**Benefits**:
- Reusable logic across components
- Separation of concerns
- Easier testing

**Example**:
```jsx
const { user, token, logout } = useAuth()
const { isDarkMode, toggleDarkMode } = useTheme()
```

### 3. Service Layer

**Pattern**: Service Locator Pattern

**Structure**:
- `apiClient.js`: Axios instance with interceptors
- `authService.js`: Authentication endpoints
- `classroomService.js`: Classroom operations
- etc.

**Benefit**: Centralized API calls, easy to mock for testing.

### 4. Route Protection

**Pattern**: Higher-Order Component (HOC) / Wrapper Component Pattern

```jsx
<ProtectedRoute requiredRoles={['admin']}>
  <AdminDashboard />
</ProtectedRoute>
```

### 5. Component Composition

**Pattern**: Presentational & Container Components

- **Presentational**: `Button`, `Card`, `Modal` (reusable UI)
- **Container**: `Dashboard`, `ClassroomManagement` (business logic)

## 🗂️ File Organization

### Components Structure

```
components/
├── ui/                    # Pure UI components
│   ├── Button.jsx
│   ├── Card.jsx
│   └── ...
├── common/               # Reusable feature components
│   ├── Sidebar.jsx
│   └── Navbar.jsx
└── index.js             # Barrel export
```

### Services Structure

```
services/
├── apiClient.js         # Axios configuration
├── authService.js       # Auth endpoints
├── classroomService.js  # Classroom endpoints
└── ...
```

## 🔄 Data Flow

### Authentication Flow

```
User Login
    ↓
Login Page Component
    ↓
authService.login() API call
    ↓
AuthContext.login() updates state
    ↓
Token stored in localStorage
    ↓
Protected routes render Dashboard
```

### API Request Flow

```
Component
    ↓
useServiceHook() or Direct Service Call
    ↓
Service Function (e.g., classroomService.getAllClassrooms())
    ↓
apiClient (with interceptors)
    ↓
Backend API
    ↓
Response Handler
    ↓
Component State Update
    ↓
Re-render
```

## 🛡️ Security Considerations

### Token Management
- JWT tokens stored in localStorage
- Automatic token attachment to API headers via interceptor
- Token refresh on 401 response

### Protected Routes
- Role-based access control
- Redirect to login on unauthorized access
- Redirect to dashboard if insufficient permissions

### Password Handling
- Client-side validation
- Password strength indicator
- Never stored in state beyond form input

## 🎨 UI/UX Patterns

### Design System
- **Colors**: Primary (Blue), Secondary (Slate), Accent (Orange)
- **Spacing**: Tailwind's scale (4px base)
- **Typography**: Inter font family
- **Radius**: lg for most elements (8px)

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Sidebar: Fixed on desktop, collapsible on mobile

### Dark Mode
- Toggle in navbar
- Preference saved in localStorage
- System preference as fallback

## 🔌 API Integration Patterns

### Request Interceptor
```javascript
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

### Response Interceptor
```javascript
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirect to login
    }
    return Promise.reject(error)
  }
)
```

## 📊 State Management Strategy

### Global State (Context API)
- **AuthContext**: User, token, authentication state
- **ThemeContext**: Dark mode setting
- **ToastContext**: Toast notifications

### Local State (useState)
- Form inputs
- UI toggles (modals, dropdowns)
- Temporary data

### Persistence (localStorage)
- Auth token
- Theme preference
- User profile cache

## 🔍 Code Examples

### Creating a New Feature

1. **Create Service**
```jsx
// services/featureService.js
export const featureService = {
  getAll: async () => {
    const response = await apiClient.get('/features')
    return response.data
  }
}
```

2. **Create Page Component**
```jsx
// pages/dashboard/Feature.jsx
import { DashboardLayout } from '../../layouts/DashboardLayout'
import { Card } from '../../components/ui'

const Feature = () => {
  return (
    <DashboardLayout>
      <h1>Feature Page</h1>
    </DashboardLayout>
  )
}
export default Feature
```

3. **Add Route**
```jsx
// routes/AppRoutes.jsx
<Route path="/feature" element={<ProtectedRoute><Feature /></ProtectedRoute>} />
```

4. **Add to Sidebar**
```jsx
// components/common/Sidebar.jsx
{
  label: 'Feature',
  icon: <FiIcon />,
  path: '/feature',
  roles: ['admin', 'lecturer']
}
```

## 🧩 Component Reusability

### Reusable UI Component
```jsx
// Used multiple times across the app
<Button variant="primary" size="lg" onClick={handleClick}>
  Click Me
</Button>
```

### Reusable Custom Hook
```jsx
// Used in any component
const { currentPage, totalPages, currentItems } = usePagination(items, 10)
```

## 🚀 Performance Optimization

### Code Splitting (via React Router)
- Each route is lazy-loaded
- Reduces initial bundle size

### Memoization (React.memo)
- For expensive re-renders
- Props comparison

### Event Throttling/Debouncing
- Search input (debounce)
- Window resize (throttle)

## 📚 Best Practices Implemented

1. **Separation of Concerns**: Logic, presentation, and styling separated
2. **DRY (Don't Repeat Yourself)**: Reusable components and utilities
3. **SOLID Principles**: Single responsibility, proper abstraction
4. **Error Handling**: Try-catch blocks and user feedback
5. **Type Safety**: Proper prop validation (future: TypeScript)
6. **Responsive Design**: Mobile-first, all devices supported
7. **Accessibility**: Semantic HTML, ARIA labels where needed

## 🔧 Extending the Application

### Adding a New Service
1. Create `services/newService.js`
2. Define API endpoints
3. Export service functions
4. Use in components

### Adding a New Page
1. Create page in `pages/dashboard/`
2. Use `DashboardLayout`
3. Import components
4. Add route in `AppRoutes.jsx`
5. Add menu item in `Sidebar.jsx`

### Adding a New Component
1. Create in `components/ui/` or `components/common/`
2. Export from `components/index.js`
3. Use in pages or other components

## 📖 Documentation Standards

- Clear, concise comments
- JSDoc for complex functions
- README for each major module
- SETUP.md for initial setup

---

**Last Updated**: February 2024
