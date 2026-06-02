# Quick Reference Guide

## 🎯 Common Tasks

### 1. Display a Toast Notification

```jsx
import { useToast } from '../hooks/useToast'

const MyComponent = () => {
  const { showToast } = useToast()

  const handleSuccess = () => {
    showToast('Operation successful!', 'success', 3000)
  }

  return <button onClick={handleSuccess}>Save</button>
}
```

**Toast Types**: `success`, `error`, `warning`, `info`

---

### 2. Check User Authentication

```jsx
import { useAuth } from '../hooks/useAuth'

const MyComponent = () => {
  const { isAuthenticated, user, userRole } = useAuth()

  if (!isAuthenticated) return <div>Please login</div>
  return <div>Welcome {user.name}</div>
}
```

---

### 3. Create a Modal Dialog

```jsx
import { useState } from 'react'
import { Modal, Button } from '../components/ui'

const MyComponent = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="My Modal"
      >
        <p>Modal content here</p>
      </Modal>
    </>
  )
}
```

---

### 4. Make an API Call

```jsx
import { useEffect, useState } from 'react'
import { classroomService } from '../services/classroomService'
import { useToast } from '../hooks/useToast'

const MyComponent = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const { showToast } = useToast()

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const response = await classroomService.getAllClassrooms()
        setData(response.data)
      } catch (error) {
        showToast(error.message, 'error')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return <div>{/* render data */}</div>
}
```

---

### 5. Create a Form with Validation

```jsx
import { useState } from 'react'
import { Input, Button } from '../components/ui'
import { validateEmail } from '../utils/validators'

const MyForm = () => {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})

  const handleValidate = () => {
    const newErrors = {}
    if (!validateEmail(formData.email)) {
      newErrors.email = 'Invalid email'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (handleValidate()) {
      // Submit form
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        error={errors.email}
      />
      <Input
        label="Password"
        type="password"
        value={formData.password}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        error={errors.password}
      />
      <Button type="submit">Submit</Button>
    </form>
  )
}
```

---

### 6. Toggle Dark Mode

```jsx
import { useTheme } from '../hooks/useTheme'

const ThemeToggle = () => {
  const { isDarkMode, toggleDarkMode } = useTheme()

  return (
    <button onClick={toggleDarkMode}>
      {isDarkMode ? 'Light Mode' : 'Dark Mode'}
    </button>
  )
}
```

---

### 7. Add Pagination to a List

```jsx
import { usePagination } from '../hooks/usePagination'
import { Table, Button } from '../components/ui'

const PaginatedList = ({ items }) => {
  const { currentPage, totalPages, currentItems, nextPage, prevPage } = 
    usePagination(items, 10)

  return (
    <>
      <Table columns={columns} data={currentItems} />
      <div className="flex gap-2">
        <Button onClick={prevPage} disabled={currentPage === 1}>
          Previous
        </Button>
        <span>Page {currentPage} of {totalPages}</span>
        <Button onClick={nextPage} disabled={currentPage === totalPages}>
          Next
        </Button>
      </div>
    </>
  )
}
```

---

### 8. Format Data

```jsx
import { formatDate, formatTime, formatFileSize, formatPercentage } from '../utils/formatters'

// Usage
formatDate('2024-02-15')        // "February 15, 2024"
formatTime('2024-02-15 10:30')  // "10:30 AM"
formatFileSize(5242880)         // "5 MB"
formatPercentage(75, 100)       // "75%"
```

---

### 9. Get User Initials for Avatar

```jsx
import { getInitials } from '../utils/helpers'

const Avatar = ({ name }) => {
  return (
    <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center">
      {getInitials(name)}
    </div>
  )
}
```

---

### 10. Show a Confirmation Dialog

```jsx
import { useState } from 'react'
import { Modal, Button } from '../components/ui'

const ConfirmDelete = ({ onConfirm }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button variant="danger" onClick={() => setIsOpen(true)}>
        Delete
      </Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Confirm Delete">
        <p className="mb-6">Are you sure you want to delete this?</p>
        <div className="flex gap-2">
          <Button variant="outline" fullWidth onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            fullWidth
            onClick={() => {
              onConfirm()
              setIsOpen(false)
            }}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </>
  )
}
```

---

## 🎨 UI Components Quick Reference

### Button
```jsx
<Button variant="primary" size="md" disabled={false} onClick={handleClick}>
  Click Me
</Button>
```
Variants: `primary`, `secondary`, `accent`, `outline`, `ghost`, `danger`, `success`
Sizes: `sm`, `md`, `lg`, `xl`

### Card
```jsx
<Card>
  <CardHeader>Header</CardHeader>
  <CardBody>Content</CardBody>
  <CardFooter>Footer</CardFooter>
</Card>
```

### Input
```jsx
<Input
  label="Email"
  type="email"
  placeholder="Enter email"
  value={value}
  onChange={handler}
  error={errorMsg}
  helperText="Helper text"
/>
```

### Modal
```jsx
<Modal isOpen={true} onClose={handler} title="Modal Title" size="lg">
  Content
</Modal>
```
Sizes: `sm`, `md`, `lg`, `xl`, `2xl`

### Badge
```jsx
<Badge variant="success">Completed</Badge>
```
Variants: `primary`, `success`, `warning`, `danger`

### Table
```jsx
<Table
  columns={[
    { key: 'name', label: 'Name' },
    { key: 'status', label: 'Status', render: (value) => <Badge>{value}</Badge> }
  ]}
  data={items}
  loading={false}
  pagination={paginationObj}
/>
```

---

## 🔄 Service Usage Quick Reference

### Authentication Service
```jsx
authService.login(email, password)
authService.register(userData)
authService.forgotPassword(email)
authService.changePassword(current, newPass)
```

### Classroom Service
```jsx
classroomService.getAllClassrooms(params)
classroomService.getClassroomById(id)
classroomService.createClassroom(data)
classroomService.updateClassroom(id, data)
classroomService.deleteClassroom(id)
classroomService.searchClassrooms(query)
```

### Assignment Service
```jsx
assignmentService.getAllAssignments(params)
assignmentService.createAssignment(data)
assignmentService.uploadFile(assignmentId, file)
assignmentService.getSubmissions(assignmentId)
```

### Attendance Service
```jsx
attendanceService.markAttendance(classroomId, data)
attendanceService.getAttendanceRecords(classroomId)
attendanceService.getAttendancePercentage(classroomId)
```

### Announcement Service
```jsx
announcementService.getAllAnnouncements(params)
announcementService.createAnnouncement(data)
announcementService.getRecentAnnouncements(limit)
```

### Grade Service
```jsx
gradeService.getAllGrades(params)
gradeService.getStudentGrades(studentId)
gradeService.addGrade(data)
gradeService.calculateGPA(studentId)
```

---

## 📁 File Location Reference

| Task | Location |
|------|----------|
| Add new page | `src/pages/dashboard/` |
| Add new API service | `src/services/` |
| Add new UI component | `src/components/ui/` |
| Add custom hook | `src/hooks/` |
| Add utility function | `src/utils/` |
| Add context | `src/context/` |
| Add route | `src/routes/AppRoutes.jsx` |
| Styling | `src/index.css` (global), Tailwind classes (component) |

---

## ⚡ Keyboard Shortcuts & Tips

- **VS Code Format**: `Alt + Shift + F` (Windows) or `Option + Shift + F` (Mac)
- **Quick Open File**: `Ctrl + P` (Windows) or `Cmd + P` (Mac)
- **Find in Files**: `Ctrl + Shift + F` (Windows) or `Cmd + Shift + F` (Mac)

---

## 🐛 Debugging Tips

1. **Check Console Errors**
   - Open DevTools: `F12`
   - Check Console tab

2. **React DevTools**
   - Install React DevTools extension
   - Inspect component props and state

3. **Network Issues**
   - Open Network tab in DevTools
   - Check API requests and responses

4. **Dark Mode Issues**
   - Check localStorage for theme setting
   - Verify `dark` class on `<html>` element

5. **Responsive Issues**
   - Use DevTools device emulation
   - Check Tailwind breakpoints

---

## 📚 Learning Resources

- [React Hooks Documentation](https://react.dev/reference/react)
- [Tailwind CSS Classes](https://tailwindcss.com/docs)
- [React Router Guide](https://reactrouter.com/docs)
- [Axios Examples](https://axios-http.com/docs/example)

---

**Happy Coding!** 🚀
