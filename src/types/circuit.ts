export  type Theme = 'light' | 'dark' | 'high-contrast'

export  interface Gate {
  id: string
  type: 'H' | 'X' | 'Y' | 'Z' | 'CNOT' | 'Rz' | 'Ry' | 'P'
  position: {
    qubit: number
    timestep: number
  }
  targets?: number[]
  controls?: number[]
  parameters?: Record<string, number>
} 

export interface Circuit {
  id: string
  name: string
  gates: Gate[]
  qubits: number
  createdAt: Date
  updatedAt: Date
}
 