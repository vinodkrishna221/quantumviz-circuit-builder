import  { useEffect } from 'react'
import hotkeys from 'hotkeys-js'

interface HotkeysProviderProps {
  children: React.ReactNode
}

export function HotkeysProvider({ children }: HotkeysProviderProps) {
  useEffect(() => {
    hotkeys('ctrl+s', (e) => {
      e.preventDefault()
      // Save circuit
    })

    hotkeys('ctrl+z', (e) => {
      e.preventDefault()
      // Undo
    })

    hotkeys('ctrl+y', (e) => {
      e.preventDefault()
      // Redo
    })

    hotkeys('delete', (e) => {
      e.preventDefault()
      // Delete selected gates
    })

    return () => {
      hotkeys.unbind('ctrl+s')
      hotkeys.unbind('ctrl+z')
      hotkeys.unbind('ctrl+y')
      hotkeys.unbind('delete')
    }
  }, [])

  return <>{children}</>
}
 