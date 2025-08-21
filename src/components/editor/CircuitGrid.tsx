import  { useDroppable } from '@dnd-kit/core'
import { useCircuitStore } from '../../stores/circuitStore'
import { useUIStore } from '../../stores/uiStore'
import type { Gate } from '../../types/circuit'

function GridCell({ qubit, timestep, gate, onClick }: {
  qubit: number
  timestep: number
  gate?: Gate
  onClick: () => void
}) {
  const { isOver, setNodeRef } = useDroppable({
    id: `cell-${qubit}-${timestep}`,
    data: { qubit, timestep }
  })

  return (
    <div
      ref={setNodeRef}
      onClick={onClick}
      className={`
        w-12 h-12 border border-gray-200 flex items-center justify-center cursor-pointer
        transition-all hover:bg-gray-50 relative
        ${isOver ? 'bg-blue-50 border-blue-300' : ''}
        ${gate ? 'bg-white' : ''}
      `}
    >
      {gate && (
        <div 
          className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs"
          style={{ backgroundColor: getGateColor(gate.type) }}
        >
          {gate.type}
        </div>
      )}
    </div>
  )
}

function getGateColor(type: string): string {
  const colors: Record<string, string> = {
    'X': '#EF4444',
    'Y': '#F59E0B',
    'Z': '#8B5CF6',
    'H': '#3B82F6',
    'CX': '#10B981',
    'CZ': '#06B6D4',
    'RZ': '#F97316',
    'RY': '#EC4899'
  }
  return colors[type] || '#6B7280'
}

interface  CircuitGridProps {
  onGateSelect?: (gateId: string) => void
}

export default function CircuitGrid({ onGateSelect }: CircuitGridProps = {}) { 
  const { qubits, timesteps, currentCircuit, selectGate, clearSelection } = useCircuitStore()
  const { zoom } = useUIStore()

  const handleCellClick = (qubit: number, timestep: number) => {
    const gate = currentCircuit?.gates.find(
      g => g.position.qubit === qubit && g.position.timestep === timestep
    )
    if (gate) {
      selectGate(gate.id)
    } else {
      clearSelection()
    }
  }

  return (
       <div className="p-4 overflow-auto relative"> 
      <div 
        className="inline-block"
        style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}
      >
        <div className="grid gap-1" style={{ gridTemplateColumns: `60px repeat(${timesteps}, 48px)` }}>
          {/* Header row */}
          <div></div>
          {Array.from({ length: timesteps }, (_, i) => (
            <div key={i} className="text-xs text-text-secondary text-center py-2">
              t{i}
            </div>
          ))}

                   {/* Circuit rows */}
          {Array.from({ length: qubits }, (_, qubit) => [
            <div key={`label-${qubit}`} className="flex items-center justify-center text-sm font-medium text-text-primary">
              q{qubit}
            </div>,
            ...Array.from({ length: timesteps }, (_, timestep) => {
              const gate = currentCircuit?.gates.find(
                g => g.position.qubit === qubit && g.position.timestep === timestep
              )
              return (
                <GridCell
                  key={`${qubit}-${timestep}`}
                  qubit={qubit}
                  timestep={timestep}
                  gate={gate}
                  onClick={() => handleCellClick(qubit, timestep)}
                />
              )
            })
          ]).flat()} 
        </div>
      </div>
    </div>
  )
}
 