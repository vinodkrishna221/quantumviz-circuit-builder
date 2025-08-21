import  React, { useState, useEffect } from 'react'
import { X, Save } from 'lucide-react'
import { useCircuitStore } from '../../stores/circuitStore'
import { useGateValidation } from '../../hooks/useGateValidation'
import type { Gate } from '../../types/circuit'

interface GateParameterPanelProps {
  isOpen: boolean
  onClose: () => void
}

export default function GateParameterPanel({ isOpen, onClose }: GateParameterPanelProps) {
  const { currentCircuit, selectedGateId, updateGateParameter } = useCircuitStore()
  const { validateParameter, clampParameter, getParameterLabel, hasParameters } = useGateValidation()
  const [values, setValues] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})

  const selectedGate = currentCircuit?.gates.find(g => g.id === selectedGateId)

  useEffect(() => {
    if (selectedGate?.parameters) {
      const newValues: Record<string, string> = {}
      Object.entries(selectedGate.parameters).forEach(([key, value]) => {
        newValues[key] = value.toString()
      })
      setValues(newValues)
      setErrors({})
    } else {
      setValues({})
      setErrors({})
    }
  }, [selectedGate])

  const handleValueChange = (key: string, value: string) => {
    setValues(prev => ({ ...prev, [key]: value }))
    
    const numValue = parseFloat(value)
    const error = validateParameter(selectedGate?.type || '', key, numValue)
    
    setErrors(prev => ({ ...prev, [key]: error || '' }))
    
    if (!error && selectedGateId) {
      const clampedValue = clampParameter(selectedGate?.type || '', key, numValue)
      updateGateParameter(selectedGateId, key, clampedValue)
    }
  }

  const handleSave = () => {
    if (selectedGateId && Object.values(errors).every(error => !error)) {
      Object.entries(values).forEach(([key, value]) => {
        const numValue = parseFloat(value)
        if (!isNaN(numValue)) {
          const clampedValue = clampParameter(selectedGate?.type || '', key, numValue)
          updateGateParameter(selectedGateId, key, clampedValue)
        }
      })
      onClose()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
  }

  if (!isOpen || !selectedGate) return null

  const gateHasParams = hasParameters(selectedGate.type)
  const hasErrors = Object.values(errors).some(error => error)

  return (
    <div 
      className="fixed inset-y-0 right-0 w-80 bg-secondary border-l border-border shadow-lg z-50"
      role="dialog"
      aria-labelledby="gate-parameter-title"
      data-testid="gate-parameter-panel"
      onKeyDown={handleKeyDown}
    >
      <div className="h-full flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 id="gate-parameter-title" className="text-lg font-semibold text-text-primary">
            {selectedGate.type} Gate
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded"
            aria-label="Close panel"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 p-4 space-y-4">
          {!gateHasParams ? (
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-gray-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
                <span className="text-xl">⚛️</span>
              </div>
              <p className="text-text-secondary text-sm">
                This gate has no configurable parameters
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {selectedGate.type === 'Rz' || selectedGate.type === 'Ry' ? (
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    {getParameterLabel(selectedGate.type, 'theta')}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={values.theta || ''}
                    onChange={(e) => handleValueChange('theta', e.target.value)}
                    className="w-full p-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-primary"
                    placeholder="Enter angle in radians"
                    data-testid="input-parameter-theta"
                    aria-label="Rotation angle in radians"
                  />
                  {errors.theta && (
                    <p 
                      className="text-red-500 text-xs mt-1" 
                      role="alert" 
                      aria-live="polite"
                      data-testid="error-invalid-parameter"
                    >
                      {errors.theta}
                    </p>
                  )}
                  <p className="text-xs text-text-secondary mt-1">
                    Range: -2π to 2π radians
                  </p>
                </div>
              ) : selectedGate.type === 'P' ? (
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    {getParameterLabel(selectedGate.type, 'phi')}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={values.phi || ''}
                    onChange={(e) => handleValueChange('phi', e.target.value)}
                    className="w-full p-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-primary"
                    placeholder="Enter phase in radians"
                    aria-label="Phase angle in radians"
                  />
                  {errors.phi && (
                    <p className="text-red-500 text-xs mt-1" role="alert" aria-live="polite">
                      {errors.phi}
                    </p>
                  )}
                  <p className="text-xs text-text-secondary mt-1">
                    Range: -2π to 2π radians
                  </p>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {gateHasParams && (
          <div className="p-4 border-t border-border">
            <button
              onClick={handleSave}
              disabled={hasErrors}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-accent-primary text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors"
              data-testid="btn-save-parameter"
            >
              <Save size={16} />
              Save Parameters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
 