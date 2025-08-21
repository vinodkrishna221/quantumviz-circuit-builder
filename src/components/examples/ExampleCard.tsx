import  React from 'react'
import { Play, Eye } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface ExampleCardProps {
  id: string
  title: string
  description: string
  category: string
  qubits: number
  gateCount: number
}

export default function ExampleCard({ id, title, description, category, qubits, gateCount }: ExampleCardProps) {
  const navigate = useNavigate()

  const handleOpenInEditor = () => {
    navigate(`/editor?exampleId=${id}`)
  }

  return (
    <div 
      className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow"
      role="article"
      data-testid={`example-card-${id}`}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
        <span className="px-2 py-1 bg-gray-100 text-xs font-medium text-text-secondary rounded">
          {category}
        </span>
      </div>
      
      <p className="text-text-secondary text-sm mb-4">{description}</p>
      
      <div className="flex items-center space-x-4 text-xs text-text-secondary mb-4">
        <span>{qubits} qubit{qubits !== 1 ? 's' : ''}</span>
        <span>{gateCount} gate{gateCount !== 1 ? 's' : ''}</span>
      </div>
      
      <div className="flex space-x-2">
        <button
          onClick={handleOpenInEditor}
          className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-accent-primary text-white rounded-xl hover:bg-indigo-700 transition-colors"
        >
          <Play size={14} />
          <span className="text-sm">Open in Editor</span>
        </button>
        <button className="flex items-center justify-center px-3 py-2 border border-gray-200 text-text-secondary rounded-xl hover:bg-gray-50 transition-colors">
          <Eye size={14} />
        </button>
      </div>
    </div>
  )
}
 