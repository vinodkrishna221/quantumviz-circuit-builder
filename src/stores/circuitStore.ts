import  { create } from 'zustand'
import type { Circuit, Gate } from '../types/circuit'

interface  CircuitState {
  currentCircuit: Circuit | null
  selectedGates: string[]
  selectedGateId: string | null
  qubits: number
  timesteps: number
  setCurrentCircuit: (circuit: Circuit | null) => void
  setQubits: (qubits: number) => void
  setTimesteps: (timesteps: number) => void
  addGate: (gate: Omit<Gate, 'id'>) => void
  removeGate: (gateId: string) => void
  updateGate: (gateId: string, updates: Partial<Gate>) => void
  updateGateParameter: (gateId: string, key: string, value: number) => void
  selectGate: (gateId: string) => void
  clearSelection: () => void
  clearCircuit: () => void
} 

export  const useCircuitStore = create<CircuitState>((set, get) => ({
  currentCircuit: null,
  selectedGates: [],
  selectedGateId: null,
  qubits: 3,
  timesteps: 10, 
  setCurrentCircuit: (circuit) => set({ currentCircuit: circuit }),
  setQubits: (qubits) => set({ qubits }),
  setTimesteps: (timesteps) => set({ timesteps }),
  addGate: (gate) => {
    const newGate: Gate = { ...gate, id: `gate-${Date.now()}` }
    const { currentCircuit } = get()
    if (currentCircuit) {
      set({
        currentCircuit: {
          ...currentCircuit,
          gates: [...currentCircuit.gates, newGate],
          updatedAt: new Date()
        }
      })
    }
  },
  removeGate: (gateId) => {
    const { currentCircuit } = get()
    if (currentCircuit) {
      set({
        currentCircuit: {
          ...currentCircuit,
          gates: currentCircuit.gates.filter(g => g.id !== gateId),
          updatedAt: new Date()
        },
        selectedGates: get().selectedGates.filter(id => id !== gateId)
      })
    }
  },
  updateGate: (gateId, updates) => {
    const { currentCircuit } = get()
    if (currentCircuit) {
      set({
        currentCircuit: {
          ...currentCircuit,
          gates: currentCircuit.gates.map(g => 
            g.id === gateId ? { ...g, ...updates } : g
          ),
          updatedAt: new Date()
        }
      })
    }
  },
   updateGateParameter: (gateId, key, value) => {
    const { currentCircuit } = get()
    if (currentCircuit) {
      set({
        currentCircuit: {
          ...currentCircuit,
          gates: currentCircuit.gates.map(g => 
            g.id === gateId 
              ? { ...g, parameters: { ...g.parameters, [key]: value } }
              : g
          ),
          updatedAt: new Date()
        }
      })
    }
  },
  selectGate: (gateId) => set({ selectedGates: [gateId], selectedGateId: gateId }),
  clearSelection: () => set({ selectedGates: [], selectedGateId: null }), 
  clearCircuit: () => {
    const { currentCircuit } = get()
    if (currentCircuit) {
      set({
        currentCircuit: {
          ...currentCircuit,
          gates: [],
          updatedAt: new Date()
        },
        selectedGates: []
      })
    }
  }
}))
 