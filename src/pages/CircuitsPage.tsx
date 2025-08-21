import  { useState } from 'react'
import { Plus, Search, Filter } from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'

export default function CircuitsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <AppLayout>
      <div className="p-6" data-testid="page-circuits">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-semibold text-text-primary">My Circuits</h1>
            <button className="flex items-center space-x-2 px-4 py-2 bg-accent-primary text-white rounded-xl hover:bg-indigo-700 transition-colors">
              <Plus size={16} />
              <span>New Circuit</span>
            </button>
          </div>

          <div className="flex items-center space-x-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={16} />
              <input
                type="text"
                placeholder="Search circuits..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-accent-primary"
              />
            </div>
            <button className="flex items-center space-x-2 px-3 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <Filter size={16} />
              <span>Filter</span>
            </button>
          </div>

          <div className="bg-secondary rounded-2xl shadow-custom p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl">📋</span>
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">No circuits yet</h3>
            <p className="text-text-secondary mb-4">Create your first quantum circuit to get started</p>
            <button className="px-6 py-3 bg-accent-primary text-white rounded-xl hover:bg-indigo-700 transition-colors">
              Create Circuit
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
 