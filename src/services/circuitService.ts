interface  Gate {
  id: string
  type: string
  position: { x: number; y: number }
  qubit: number
}

interface Circuit {
  id: string
  name: string
  gates: Gate[]
  qubits: number
  createdAt: Date
  updatedAt: Date
}

interface SimulationResult {
  probabilities: Record<string, number>
  measurementCounts: Record<string, number>
  statevector: Complex[]
}

interface Complex {
  real: number
  imaginary: number
}

export const circuitService = {
  async saveCircuit(circuit: Circuit): Promise<Circuit> {
    await new Promise(resolve => setTimeout(resolve, 500))
    return circuit
  },

  async loadCircuit(id: string): Promise<Circuit | null> {
    await new Promise(resolve => setTimeout(resolve, 300))
    return null
  },

  async getAllCircuits(): Promise<Circuit[]> {
    await new Promise(resolve => setTimeout(resolve, 400))
    return []
  },

  async deleteCircuit(id: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 200))
  },

  async simulateCircuit(circuit: Circuit): Promise<SimulationResult> {
    await new Promise(resolve => setTimeout(resolve, 1000))
    return {
      probabilities: { '00': 0.5, '11': 0.5 },
      measurementCounts: { '00': 500, '11': 500 },
      statevector: [
        { real: 0.707, imaginary: 0 },
        { real: 0, imaginary: 0 },
        { real: 0, imaginary: 0 },
        { real: 0.707, imaginary: 0 }
      ]
    }
  },

  async exportCircuit(circuit: Circuit, format: 'qasm' | 'json'): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 300))
    if (format === 'json') {
      return JSON.stringify(circuit, null, 2)
    }
    return 'OPENQASM 2.0;\ninclude "qelib1.inc";\nqreg q[2];\nh q[0];\ncx q[0],q[1];'
  },

  async importCircuit(data: string, format: 'qasm' | 'json'): Promise<Circuit> {
    await new Promise(resolve => setTimeout(resolve, 500))
    return {
      id: `circuit-${Date.now()}`,
      name: 'Imported Circuit',
      gates: [],
      qubits: 2,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  }
}
 