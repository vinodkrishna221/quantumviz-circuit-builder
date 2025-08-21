import  { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'

export default function NotFoundPage() {
  return (
    <AppLayout>
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-2xl mx-auto mb-6 flex items-center justify-center">
            <span className="text-4xl">🔍</span>
          </div>
          <h1 className="text-3xl font-bold text-text-primary mb-4">Page Not Found</h1>
          <p className="text-text-secondary mb-6 max-w-md">
            The page you're looking for doesn't exist. It might have been moved or deleted.
          </p>
          <Link
            to="/editor"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-accent-primary text-white rounded-xl hover:bg-indigo-700 transition-colors"
          >
            <Home size={20} />
            <span>Go to Editor</span>
          </Link>
        </div>
      </div>
    </AppLayout>
  )
}
 