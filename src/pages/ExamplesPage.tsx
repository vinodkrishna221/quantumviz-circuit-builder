import  React, { useState } from 'react'
import { Search, Filter } from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'
import ExampleCard from '../components/examples/ExampleCard'
import { getExamples } from '../utils/loadExample'

export default function ExamplesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  
  const examples = getExamples()
  const categories = ['All', ...Array.from(new Set(examples.map(ex => ex.category)))]

  const filteredExamples = examples.filter(example => {
    const matchesSearch = example.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         example.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || example.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <AppLayout>
      <div className="p-6" data-testid="page-examples">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-semibold text-text-primary mb-6">Example Circuits Gallery</h1>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
              <input
                type="text"
                placeholder="Search examples..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-accent-primary"
                aria-label="Search examples"
                data-testid="examples-search"
              />
            </div>
            
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-accent-primary bg-white appearance-none cursor-pointer"
                data-testid="examples-filter"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="examples-grid">
            {filteredExamples.map((example) => (
              <ExampleCard
                key={example.id}
                id={example.id}
                title={example.title}
                description={example.description}
                category={example.category}
                qubits={example.circuit.qubits}
                gateCount={example.circuit.gates.length}
              />
            ))}
          </div>

          {filteredExamples.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="text-lg font-medium text-text-primary mb-2">No examples found</h3>
              <p className="text-text-secondary">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  )
} 
 