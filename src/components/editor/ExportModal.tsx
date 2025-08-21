import  { useState } from 'react'
import { X, Download, Copy, CheckCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Circuit } from '../../types/circuit'

interface ExportModalProps {
  isOpen: boolean
  onClose: () => void
  circuit: Circuit | null
}

export default function ExportModal({ isOpen, onClose, circuit }: ExportModalProps) {
  const [copied, setCopied] = useState(false)

  const circuitJson = circuit ? JSON.stringify(circuit, null, 2) : ''

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(circuitJson)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const handleDownload = () => {
    if (!circuit) return

    const blob = new Blob([circuitJson], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${circuit.name.replace(/\s+/g, '_')}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-secondary rounded-2xl p-6 w-full max-w-2xl mx-4 max-h-[80vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-text-primary">Export Circuit</h2>
              <button
                onClick={onClose}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 min-h-0">
              <div className="h-full border border-gray-200 rounded-xl">
                <pre className="h-full p-4 overflow-auto text-sm font-mono text-text-primary">
                  {circuitJson}
                </pre>
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                onClick={onClose}
                className="px-4 py-2 text-text-secondary border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button
                onClick={handleCopy}
                className="flex items-center space-x-2 px-4 py-2 text-text-secondary border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                {copied ? <CheckCircle size={16} className="text-green-500" /> : <Copy size={16} />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
              <button
                onClick={handleDownload}
                disabled={!circuit}
                className="flex items-center space-x-2 px-4 py-2 bg-accent-primary text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Download size={16} />
                <span>Download</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
 