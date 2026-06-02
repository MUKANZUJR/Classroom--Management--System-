# Classroom Management System - Frontend

A modern, responsive frontend for a Classroom Management System built with React.js and Tailwind CSS. Perfect for educational institutions to manage classrooms, assignments, attendance, and more.

## 🎯 Features

### Authentication
- Login with email/password
- User registration
- Forgot password functionality
- JWT token management
- Role-based access control

### Dashboard
- Welcome section with statistics
- Upcoming classes overview
- Recent announcements
- Assignment reminders
- Attendance summary

### Core Features
- **Classroom Management**: Create, edit, delete, and search classrooms
- **Assignments**: Upload, manage, and track assignment submissions
- **Attendance**: Mark and track student attendance
- **Announcements**: Create and manage announcements
- **Grades**: View and manage student grades
- **Settings**: User profile, password, preferences

### User Roles
- **Admin**: Full system access, user management
- **Lecturer**: Manage classes, assignments, and attendance
- **Student**: Access courses, submit assignments, view grades

## 🛠️ Tech Stack

- **React 18.2**: Modern UI framework
- **React Router DOM 6**: Navigation and routing
- **Tailwind CSS 3**: Utility-first CSS framework
- **Axios**: HTTP client for API requests
- **React Icons**: Icon library
- **Context API**: State management
- **Vite**: Build tool

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── common/         # Sidebar, Navbar, etc.
│   ├── ui/            # Buttons, Cards, etc.
│   └── forms/         # Form components
├── pages/             # Page components
│   ├── auth/         # Login, Register, etc.
│   ├── dashboard/    # Main dashboard pages
│   └── notfound/     # 404 page
├── layouts/          # Layout components
├── routes/           # Routing configuration
├── context/          # Context API setup
├── services/         # API services
├── hooks/            # Custom hooks
├── utils/            # Utility functions
├── assets/           # Images, fonts, etc.
├── App.jsx           # Main App component
└── main.jsx          # Entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn installed

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```
   The app will open at `http://localhost:5173`

3. **Build for production**:
   ```bash
   npm run build
   ```

## 🎨 Design System

### Color Theme
- **Primary**: Blue (`#1e40af`)
- **Secondary**: Slate (`#64748b`)
- **Accent**: Orange (`#f97316`)
- **Success**: Green (`#10b981`)
- **Danger**: Red (`#ef4444`)
- **Warning**: Amber (`#f59e0b`)

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Responsive sidebar and navigation

## 🔐 Security Features

- JWT token handling
- Protected routes based on user roles
- Password encryption on frontend (hashing for display)
- Secure API communication with Axios interceptors

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🌙 Dark Mode

The application includes a complete dark mode toggle for comfortable usage in low-light environments.

## 📝 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_JWT_TOKEN_KEY=auth_token
```

## 🔄 API Integration

The frontend includes Axios services for:
- Authentication (login, register, logout)
- Classrooms management
- Assignments handling
- Attendance tracking
- Announcements management
- Grades retrieval

Configure your API endpoint in `.env` file.

## 📚 Components Documentation

### Common Components
- `Sidebar`: Navigation sidebar with menu items
- `Navbar`: Top navigation bar with notifications and user menu
- `Card`: Reusable card component
- `Button`: Various button styles
- `Modal`: Reusable modal dialog
- `Toast`: Notification system

### Page Components
- `Dashboard`: Main dashboard page
- `Login`: Authentication page
- `ClassroomManagement`: Classroom CRUD operations
- `Assignments`: Assignment management
- `Attendance`: Attendance tracking
- `Announcements`: Announcement management
- `Grades`: Grades display
- `Settings`: User settings

## 🎯 Features Overview

### Dashboard
- Statistics cards showing key metrics
- Upcoming classes list
- Recent announcements feed
- Assignment reminders
- Attendance summary

### Classrooms
- Create new classrooms
- Edit classroom details
- Delete classrooms
- Search functionality
- View class details with student list

### Assignments
- Upload and manage assignments
- Set due dates
- Track submission status
- File upload interface
- Download submissions

### Attendance
- Mark attendance
- View attendance history
- Generate attendance reports
- Attendance percentage calculation

### Announcements
- Create and edit announcements
- Delete announcements
- Rich text editor support
- Announcement feed view

### Grades
- Student grades table
- GPA calculation
- Progress tracking
- Export grades option

### Settings
- Update profile information
- Change password
- Dark mode toggle
- Notification preferences

## 🚀 Future Enhancements

- Real-time notifications using WebSockets
- Video conferencing integration
- Advanced reporting and analytics
- Assignment grading system
- Student progress tracking
- Mobile app version
- Integration with learning management systems

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## 📧 Contact

For questions or feedback, please contact the development team.

---

**Happy learning and teaching! 🎓**
