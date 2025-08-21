import  { toast } from 'sonner'
import { useCircuitStore } from '../stores/circuitStore'
import { Circuit } from '../types/circuit'
import examplesData from '../data/examples.json'

export interface ExampleCircuit {
  id: string
  title: string
  category: string
  description: string
  circuit: {
    qubits: number
    timesteps: number
    gates: Array<{
      id: string
      type: string
      targets: number[]
      controls?: number[]
      timestep: number
      parameters?: Record<string, number>
    }>
  }
}

export const loadExampleIntoEditor = (exampleId: string): boolean => {
  const example = examplesData.find(ex => ex.id === exampleId) as ExampleCircuit | undefined
  
  if (!example) {
    toast.error(`Example "${exampleId}" not found`)
    return false
  }

  const { setCurrentCircuit, setQubits, setTimesteps } = useCircuitStore.getState()

  // Create circuit object
  const circuit: Circuit = {
    id: `example-${exampleId}-${Date.now()}`,
    name: example.title,
    gates: example.circuit.gates.map(gate => ({
      id: gate.id,
      type: gate.type as any,
      position: {
        qubit: gate.targets[0],
        timestep: gate.timestep
      },
      targets: gate.targets,
      controls: gate.controls || [],
      parameters: gate.parameters || {}
    })),
    qubits: example.circuit.qubits,
    createdAt: new Date(),
    updatedAt: new Date()
  }

  // Load into store
  setQubits(example.circuit.qubits)
  setTimesteps(Math.max(example.circuit.timesteps, 10))
  setCurrentCircuit(circuit)

  toast.success(`Loaded example: ${example.title}`)
  return true
}

export const getExamples = (): ExampleCircuit[] => {
  return examplesData as ExampleCircuit[]
}
 