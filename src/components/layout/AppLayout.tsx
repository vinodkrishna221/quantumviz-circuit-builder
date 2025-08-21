import  { useLocation } from 'react-router-dom'
import AppHeader from './AppHeader'
import AppStatusBar from './AppStatusBar'

interface AppLayoutProps {
  children: React.ReactNode
  toolbar?: React.ReactNode
}

export default function AppLayout({ children, toolbar }: AppLayoutProps) {
  const location = useLocation()
  const showStatusBar = location.pathname === '/editor'

  return (
    <div className="min-h-screen bg-primary flex flex-col">
      <AppHeader />
      {toolbar}
      <main 
        id="main-content"
        className="flex-1 flex flex-col"
        data-testid="main"
      >
        {children}
      </main>
      {showStatusBar && <AppStatusBar />}
    </div>
  )
}
 