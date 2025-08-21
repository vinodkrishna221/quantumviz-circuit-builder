import  React, { useState } from 'react'
import { Book, Keyboard, HelpCircle, Search } from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'
import GateCard from '../components/help/GateCard'
import ShortcutTable from '../components/help/ShortcutTable'
import FaqItem from '../components/help/FaqItem'
import { Link } from 'react-router-dom'

const gates = [
  { name: 'Hadamard', symbol: 'H', description: 'Creates superposition states', category: 'Single-qubit' },
  { name: 'Pauli-X', symbol: 'X', description: 'Bit flip gate (NOT gate)', category: 'Pauli' },
  { name: 'Pauli-Y', symbol: 'Y', description: 'Bit and phase flip', category: 'Pauli' },
  { name: 'Pauli-Z', symbol: 'Z', description: 'Phase flip gate', category: 'Pauli' },
  { name: 'CNOT', symbol: 'CX', description: 'Controlled NOT gate', category: 'Two-qubit' },
  { name: 'Rotation-Z', symbol: 'Rz', description: 'Rotation around Z-axis', category: 'Parameterized' },
  { name: 'Rotation-Y', symbol: 'Ry', description: 'Rotation around Y-axis', category: 'Parameterized' },
  { name: 'Phase', symbol: 'P', description: 'Phase gate', category: 'Single-qubit' }
]

const faqs = [
  {
    question: 'What is a qubit?',
    answer: 'A qubit is the basic unit of quantum information. Unlike classical bits that can only be 0 or 1, qubits can exist in a superposition of both states simultaneously.'
  },
  {
    question: 'How do I add gates to my circuit?',
    answer: 'Drag gates from the left palette onto the circuit grid. Gates will snap to the grid positions automatically.'
  },
  {
    question: 'Can I export my circuits?',
    answer: 'Yes, use the Export button in the toolbar to download your circuit in JSON format.'
  },
  {
    question: 'What is entanglement?',
    answer: 'Entanglement is a quantum phenomenon where qubits become correlated in such a way that the quantum state of each qubit cannot be described independently.'
  },
  {
    question: 'How do I delete a gate?',
    answer: 'Click on a gate to select it, then press the Delete key or right-click for context menu options.'
  }
]

export default function HelpPage() {
  const [activeTab, setActiveTab] = useState('gates')
  const [searchTerm, setSearchTerm] = useState('')

  const tabs = [
    { id: 'gates', label: 'Quantum Gates', icon: Book },
    { id: 'shortcuts', label: 'Shortcuts', icon: Keyboard },
    { id: 'faq', label: 'FAQ', icon: HelpCircle }
  ]

  const filteredGates = gates.filter(gate => 
    gate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    gate.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <AppLayout>
      <div className="p-6" data-testid="page-help">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-semibold text-text-primary">Help & Documentation</h1>
            <Link 
              to="/editor"
              className="px-4 py-2 bg-accent-primary text-white rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Open Editor
            </Link>
          </div>
          
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6" aria-label="Help sections" data-testid="help-tabs">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                        activeTab === tab.id
                          ? 'border-accent-primary text-accent-primary'
                          : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
                      }`}
                    >
                      <Icon size={16} />
                      <span>{tab.label}</span>
                    </button>
                  )
                })}
              </nav>
            </div>
            
            <div className="p-6">
              {activeTab === 'gates' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold text-text-primary mb-4">Quantum Gates Reference</h2>
                    <div className="relative max-w-md">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Search gates..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-accent-primary"
                        aria-label="Search gates"
                        data-testid="help-search"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredGates.map((gate) => (
                      <GateCard key={gate.name} {...gate} />
                    ))}
                  </div>
                </div>
              )}
              
              {activeTab === 'shortcuts' && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-text-primary">Keyboard Shortcuts</h2>
                  <ShortcutTable />
                </div>
              )}
              
              {activeTab === 'faq' && (
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-text-primary">Frequently Asked Questions</h2>
                  <div className="space-y-3" data-testid="help-faqs">
                    {faqs.map((faq, index) => (
                      <FaqItem key={index} {...faq} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
} 
 