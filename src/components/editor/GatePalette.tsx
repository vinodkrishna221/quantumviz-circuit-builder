import  { useDraggable } from '@dnd-kit/core'

const gates = [
  { type: 'X', label: 'Pauli-X', color: '#EF4444' },
  { type: 'Y', label: 'Pauli-Y', color: '#F59E0B' },
  { type: 'Z', label: 'Pauli-Z', color: '#8B5CF6' },
  { type: 'H', label: 'Hadamard', color: '#3B82F6' },
  { type: 'CX', label: 'CNOT', color: '#10B981' },
  { type: 'CZ', label: 'C-Phase', color: '#06B6D4' },
  { type: 'RZ', label: 'Z-Rotation', color: '#F97316' },
  { type: 'RY', label: 'Y-Rotation', color: '#EC4899' }
]

function  DraggableGate({ gate }: { gate: typeof gates[0] }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: gate.type,
    data: { type: gate.type, label: gate.label }
  })

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    zIndex: isDragging ? 9999 : 'auto',
  } : undefined 

  return (
       <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`p-3 bg-white border-2 border-gray-200 rounded-xl hover:border-gray-300 cursor-grab active:cursor-grabbing transition-all hover:shadow-md ${
        isDragging ? 'opacity-50 shadow-2xl' : ''
      }`}
      title={gate.label}
    > 
      <div 
        className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm mx-auto mb-1"
        style={{ backgroundColor: gate.color }}
      >
        {gate.type}
      </div>
      <div className="text-xs text-center text-text-secondary">{gate.label}</div>
    </div>
  )
}

export default function GatePalette() {
  return (
    <div className="p-4">
      <h3 className="font-semibold text-text-primary mb-4">Quantum Gates</h3>
      <div className="grid grid-cols-2 gap-3">
        {gates.map((gate) => (
          <DraggableGate key={gate.type} gate={gate} />
        ))}
      </div>
    </div>
  )
}
 