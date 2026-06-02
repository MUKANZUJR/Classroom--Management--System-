# Getting Started with Classroom Management System Frontend

## 📋 Prerequisites

Before you begin, ensure you have:
- **Node.js 16.x or higher** - [Download here](https://nodejs.org/)
- **npm 8.x or higher** (comes with Node.js)
- **Git** (optional, for version control)
- A code editor like **VS Code** (optional)

## 🚀 Quick Start

### 1. Install Dependencies

Navigate to the project directory and install all required packages:

```bash
npm install
```

This will install:
- React 18.2
- React Router DOM 6
- Tailwind CSS 3
- Axios
- React Icons
- Vite (build tool)

### 2. Environment Setup

Create a `.env` file in the project root. Copy from `.env.example`:

```bash
cp .env.example .env
```

Then update the values as needed:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_JWT_TOKEN_KEY=auth_token
```

### 3. Start Development Server

Run the development server:

```bash
npm run dev
```

The application will automatically open in your default browser at:
```
http://localhost:5173
```

## 📦 Available Scripts

### Development
```bash
npm run dev
```
Starts the Vite development server with hot module replacement (HMR).

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `dist` folder.

### Preview Production Build
```bash
npm run preview
```
Locally preview the production build before deployment.

### Lint Code
```bash
npm run lint
```
Check code for linting errors using ESLint.

## 🏗️ Project Structure

```
src/
├── components/          # Reusable React components
│   ├── ui/             # UI components (Button, Card, Modal, etc.)
│   ├── common/         # Common components (Sidebar, Navbar)
│   └── forms/          # Form components
├── pages/              # Page components
│   ├── auth/          # Authentication pages
│   └── dashboard/     # Dashboard feature pages
├── layouts/            # Layout components
├── routes/             # Routing configuration
├── context/            # React Context API setup
├── services/           # API services
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── assets/             # Images and static files
├── App.jsx             # Main App component
├── index.css           # Global styles
└── main.jsx            # Entry point
```

## 🔐 Authentication

### Demo Credentials

The application uses mock authentication. Use any email/password to login:

- **Email**: any@email.com
- **Password**: password123

### User Roles

The system supports three user roles:
- **Admin**: Full system access
- **Lecturer**: Manage classes, assignments, attendance
- **Student**: Access courses and submit work

## 🎨 Styling with Tailwind CSS

The project uses **Tailwind CSS** for styling. All components are responsive and support dark mode.

### Custom Colors (defined in `tailwind.config.js`)
- Primary: `#1e40af` (Blue)
- Secondary: `#64748b` (Slate)
- Accent: `#f97316` (Orange)

### Using Tailwind Classes

```jsx
<button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700">
  Click Me
</button>
```

## 🌙 Dark Mode

Dark mode is automatically enabled based on system preferences. Users can toggle it in the navbar.

To enable/disable dark mode:
1. Click the theme toggle in the navbar
2. Preference is saved in localStorage

## 🔌 API Integration

The project uses **Axios** for API calls. All API endpoints are configured in the `services/` folder.

### Example API Call

```jsx
import { classroomService } from '../services/classroomService'

// Get all classrooms
const { data } = await classroomService.getAllClassrooms()

// Create classroom
await classroomService.createClassroom(classroomData)
```

### API Services Available

- `authService`: Login, register, password reset
- `classroomService`: CRUD operations for classrooms
- `assignmentService`: Assignment management
- `attendanceService`: Attendance tracking
- `announcementService`: Announcements
- `gradeService`: Grade management

## 🪝 Custom Hooks

### useAuth

Access authentication state:

```jsx
import { useAuth } from '../hooks/useAuth'

const MyComponent = () => {
  const { user, token, isAuthenticated, logout } = useAuth()
  // ...
}
```

### useTheme

Control theme:

```jsx
import { useTheme } from '../hooks/useTheme'

const MyComponent = () => {
  const { isDarkMode, toggleDarkMode } = useTheme()
  // ...
}
```

### useToast

Show notifications:

```jsx
import { useToast } from '../hooks/useToast'

const MyComponent = () => {
  const { showToast } = useToast()
  
  showToast('Success!', 'success', 3000)
  // Type: 'success', 'error', 'warning', 'info'
}
```

### usePagination

Handle pagination:

```jsx
import { usePagination } from '../hooks/usePagination'

const { currentPage, totalPages, currentItems, goToPage, nextPage, prevPage } = 
  usePagination(items, itemsPerPage)
```

## 📝 Creating Components

### Basic Component Example

```jsx
import { Button, Card, Input } from '../components'

export const MyComponent = () => {
  return (
    <Card>
      <h1>Hello World</h1>
      <Input placeholder="Enter text" />
      <Button variant="primary">Submit</Button>
    </Card>
  )
}

export default MyComponent
```

## 🧪 Testing

Currently, no testing framework is configured. To add testing:

```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom
```

## 📦 Building for Production

### Create Optimized Build

```bash
npm run build
```

This creates a `dist` folder with optimized files ready for deployment.

### Deploy to Different Platforms

**Vercel** (Recommended)
```bash
npm install -g vercel
vercel
```

**Netlify**
- Connect your GitHub repository to Netlify
- Set build command: `npm run build`
- Set publish directory: `dist`

**Traditional Server**
```bash
# Upload the contents of the dist folder to your server
scp -r dist/* user@server:/var/www/html/
```

## 🐛 Troubleshooting

### Dependencies not installing
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port 5173 already in use
```bash
npm run dev -- --port 5174
```

### Tailwind styles not showing
1. Check `tailwind.config.js` content paths
2. Rebuild with: `npm run dev`

### API calls failing
1. Check `.env` file has correct `VITE_API_BASE_URL`
2. Ensure backend server is running
3. Check browser console for CORS errors

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [React Router Docs](https://reactrouter.com)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Axios Documentation](https://axios-http.com)
- [Vite Guide](https://vitejs.dev)

## 🤝 Contributing

To contribute to this project:

1. Create a feature branch: `git checkout -b feature/amazing-feature`
2. Commit your changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Getting Help

For issues or questions:
1. Check the documentation
2. Search existing issues
3. Create a new issue with detailed information

---

**Happy Coding! 🎓**
