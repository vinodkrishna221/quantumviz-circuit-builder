import  React from 'react'

interface GateCardProps {
  name: string
  symbol: string
  description: string
  category: string
}

export default function GateCard({ name, symbol, description, category }: GateCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow" role="article">
      <div className="flex items-center space-x-3 mb-3">
        <div className="w-10 h-10 bg-accent-primary text-white rounded-lg flex items-center justify-center font-mono text-sm">
          {symbol}
        </div>
        <div>
          <h3 className="font-medium text-text-primary">{name}</h3>
          <span className="text-xs text-text-secondary">{category}</span>
        </div>
      </div>
      <p className="text-sm text-text-secondary">{description}</p>
    </div>
  )
}
 