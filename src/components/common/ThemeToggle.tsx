import  { Moon, Sun, Eye } from 'lucide-react'
import { useUIStore } from '../../stores/uiStore'

export default function ThemeToggle() {
  const { theme, setTheme } = useUIStore()

  const toggleTheme = () => {
    const themes = ['light', 'dark', 'high-contrast'] as const
    const currentIndex = themes.indexOf(theme)
    const nextTheme = themes[(currentIndex + 1) % themes.length]
    setTheme(nextTheme)
  }

  const getIcon = () => {
    switch (theme) {
      case 'light': return <Sun size={18} />
      case 'dark': return <Moon size={18} />
      case 'high-contrast': return <Eye size={18} />
    }
  }

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : theme === 'dark' ? 'high contrast' : 'light'} theme`}
      title="Toggle theme"
    >
      {getIcon()}
    </button>
  )
}
 