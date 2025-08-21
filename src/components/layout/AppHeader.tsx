import  { Link, useLocation } from 'react-router-dom'
import { Home, Book, Settings, HelpCircle, List } from 'lucide-react'
import ThemeToggle from '../common/ThemeToggle'

export default function AppHeader() {
  const location = useLocation()

  return (
    <header 
      className="bg-secondary border-b border-border px-4 py-3 flex items-center justify-between shadow-sm sticky top-0 z-50"
      data-testid="header"
    >
      <div className="flex items-center space-x-6">
        <Link to="/editor" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-accent-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">Q</span>
          </div>
          <span className="text-xl font-bold text-text-primary">QuantumViz</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-4">
          <Link 
            to="/editor" 
            className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
              location.pathname === '/editor' 
                ? 'bg-accent-primary text-white' 
                : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
            }`}
          >
            <Home size={16} />
            <span>Editor</span>
          </Link>
          <Link 
            to="/circuits" 
            className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
              location.pathname === '/circuits' 
                ? 'bg-accent-primary text-white' 
                : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
            }`}
          >
            <List size={16} />
            <span>Circuits</span>
          </Link>
          <Link 
            to="/examples" 
            className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
              location.pathname === '/examples' 
                ? 'bg-accent-primary text-white' 
                : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
            }`}
          >
            <Book size={16} />
            <span>Examples</span>
          </Link>
        </nav>
      </div>

      <div className="flex items-center space-x-3">
        <Link 
          to="/help"
          className="p-2 text-text-secondary hover:text-text-primary rounded-xl hover:bg-gray-100 transition-colors"
          aria-label="Help"
        >
          <HelpCircle size={18} />
        </Link>
        <Link 
          to="/settings"
          className="p-2 text-text-secondary hover:text-text-primary rounded-xl hover:bg-gray-100 transition-colors"
          aria-label="Settings"
        >
          <Settings size={18} />
        </Link>
        <ThemeToggle />
      </div>
    </header>
  )
}
 