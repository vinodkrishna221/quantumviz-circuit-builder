import  { useState } from 'react'
import { useCircuitStore } from '../../stores/circuitStore'
import { Trash, Edit } from 'lucide-react'

export default function PropertyPanel() {
  const { selectedGates, currentCircuit, updateGate, removeGate } = useCircuitStore()
  const [editingParam, setEditingParam] = useState<string | null>(null)

  const selectedGate = selectedGates.length === 1 
    ? currentCircuit?.gates.find(g => g.id === selectedGates[0])
    : null

  if (!selectedGate) {
    return (
      <div className="p-4">
        <h3 className="font-semibold text-text-primary mb-4">Properties</h3>
        <div className="text-text-secondary text-sm">
          Select a gate to view its properties
        </div>
      </div>
    )
  }

  const handleParameterChange = (param: string, value: number) => {
    updateGate(selectedGate.id, {
      parameters: { ...selectedGate.parameters, [param]: value }
    })
  }

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-text-primary">Properties</h3>
        <button
          onClick={() => removeGate(selectedGate.id)}
          className="p-1 text-red-500 hover:bg-red-50 rounded transition-colors"
          title="Delete gate"
        >
          <Trash size={16} />
        </button>
      </div>

      <div className="bg-gray-50 rounded-xl p-3">
        <div className="text-sm font-medium text-text-primary mb-2">Gate Info</div>
        <div className="space-y-1 text-sm">
          <div>Type: <span className="font-medium">{selectedGate.type}</span></div>
          <div>Label: <span className="font-medium">{selectedGate.label}</span></div>
          <div>Position: q{selectedGate.position.qubit}, t{selectedGate.position.timestep}</div>
        </div>
      </div>

      {selectedGate.parameters && Object.keys(selectedGate.parameters).length > 0 && (
        <div className="bg-gray-50 rounded-xl p-3">
          <div className="text-sm font-medium text-text-primary mb-3">Parameters</div>
          <div className="space-y-3">
            {Object.entries(selectedGate.parameters).map(([param, value]) => (
              <div key={param}>
                <label className="text-xs text-text-secondary uppercase tracking-wide">
                  {param}
                </label>
                <div className="flex items-center space-x-2 mt-1">
                  <input
                    type="number"
                    value={value}
                    onChange={(e) => handleParameterChange(param, parseFloat(e.target.value) || 0)}
                    className="flex-1 px-2 py-1 text-sm border border-gray-200 rounded focus:outline-none focus:border-accent-primary"
                    step="0.1"
                  />
                  <span className="text-xs text-text-secondary">rad</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={Math.PI * 2}
                  step="0.1"
                  value={value}
                  onChange={(e) => handleParameterChange(param, parseFloat(e.target.value))}
                  className="w-full mt-1"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-gray-50 rounded-xl p-3">
        <div className="text-sm font-medium text-text-primary mb-2">Circuit Stats</div>
        <div className="text-xs text-text-secondary">
          Total gates: {currentCircuit?.gates.length || 0}
        </div>
      </div>
    </div>
  )
}
 