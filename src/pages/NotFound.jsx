import { Link } from 'react-router-dom'
import { FiArrowLeft, FiHome } from 'react-icons/fi'
import { Button } from '../components/ui/Button'

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-blue-600 to-primary flex items-center justify-center p-4">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-white mb-4">404</h1>
          <h2 className="text-3xl font-bold text-white mb-2">Page Not Found</h2>
          <p className="text-blue-100 text-lg mb-8">
            Sorry, the page you are looking for does not exist or has been moved.
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <Link to="/">
            <Button variant="outline" className="flex items-center gap-2">
              <FiHome />
              Go to Dashboard
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="accent" className="flex items-center gap-2">
              <FiArrowLeft />
              Back to Login
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFound
