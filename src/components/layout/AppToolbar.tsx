import  { RefreshCw, Download, Upload, HelpCircle, Play, Settings } from 'lucide-react'
import { useCircuitStore } from '../../stores/circuitStore'
import { useUIStore } from '../../stores/uiStore'

interface AppToolbarProps {
  onImport: () => void
  onExport: () => void
}

export default function AppToolbar({ onImport, onExport }: AppToolbarProps) {
  const { clearCircuit } = useCircuitStore()
  const { zoom, setZoom } = useUIStore()

  return (
    <div 
      className="bg-secondary border-b border-border px-4 py-2 flex items-center justify-between sticky top-16 z-40"
      data-testid="toolbar"
    >
      <div className="flex items-center space-x-2">
        <button 
          onClick={clearCircuit}
          className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-gray-100 rounded-xl transition-colors"
          title="Clear circuit (Ctrl+N)"
          aria-label="Clear circuit"
        >
          <RefreshCw size={16} />
          <span className="hidden sm:inline">Clear</span>
        </button>
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={() => setZoom(Math.max(0.25, zoom - 0.25))}
          className="p-2 text-text-secondary hover:text-text-primary hover:bg-gray-100 rounded-xl transition-colors"
          title="Zoom out"
          aria-label="Zoom out"
        >
          -
        </button>
        <span className="text-sm text-text-secondary min-w-[60px] text-center">
          {Math.round(zoom * 100)}%
        </span>
        <button
          onClick={() => setZoom(Math.min(3, zoom + 0.25))}
          className="p-2 text-text-secondary hover:text-text-primary hover:bg-gray-100 rounded-xl transition-colors"
          title="Zoom in"
          aria-label="Zoom in"
        >
          +
        </button>
        <button
          onClick={() => setZoom(1)}
          className="px-2 py-1 text-xs text-text-secondary hover:text-text-primary hover:bg-gray-100 rounded transition-colors"
          title="Reset zoom"
          aria-label="Reset zoom"
        >
          Reset
        </button>
      </div>

      <div className="flex items-center space-x-2">
        <button 
          onClick={onImport}
          className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-gray-100 rounded-xl transition-colors"
          title="Import circuit"
          aria-label="Import circuit"
        >
          <Upload size={16} />
          <span className="hidden sm:inline">Import</span>
        </button>
        <button 
          onClick={onExport}
          className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-gray-100 rounded-xl transition-colors"
          title="Export circuit"
          aria-label="Export circuit"
        >
          <Download size={16} />
          <span className="hidden sm:inline">Export</span>
        </button>
        <button 
          className="flex items-center space-x-2 px-3 py-2 bg-accent-primary text-white rounded-xl hover:bg-indigo-700 transition-colors"
          title="Run simulation (F5)"
          aria-label="Run simulation"
        >
          <Play size={16} />
          <span className="hidden sm:inline">Simulate</span>
        </button>
      </div>
    </div>
  )
}
 