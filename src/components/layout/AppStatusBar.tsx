import  { useCircuitStore } from '../../stores/circuitStore'
import { useUIStore } from '../../stores/uiStore'

export default function AppStatusBar() {
  const { selectedGates, qubits, timesteps, currentCircuit } = useCircuitStore()
  const { zoom } = useUIStore()

  const selectionText = selectedGates.length === 0 
    ? 'No selection' 
    : selectedGates.length === 1 
    ? '1 gate selected' 
    : `${selectedGates.length} gates selected`

  const gateCount = currentCircuit?.gates.length || 0

  return (
    <div 
      className="bg-secondary border-t border-border px-4 py-2 flex items-center justify-between text-xs text-text-secondary sticky bottom-0 z-40"
      data-testid="statusbar"
      aria-live="polite"
    >
      <div className="flex items-center space-x-4">
        <span>{selectionText}</span>
        <span>|</span>
        <span>{gateCount} gates</span>
      </div>

      <div className="flex items-center space-x-4">
        <span>{Math.round(zoom * 100)}%</span>
        <span>|</span>
        <span>{qubits} qubits × {timesteps} steps</span>
      </div>
    </div>
  )
}
 