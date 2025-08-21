import  { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'
import { ThemeProvider } from '../components/providers/ThemeProvider'
import { HotkeysProvider } from '../components/providers/HotkeysProvider'
import AppRoutes from './routes'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
})

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <BrowserRouter>
          <HotkeysProvider>
            <a href="#main-content" className="skip-link">
              Skip to main content
            </a>
            <AppRoutes />
            <Toaster position="bottom-right" />
          </HotkeysProvider>
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
 