import  React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FaqItemProps {
  question: string
  answer: string
}

export default function FaqItem({ question, answer }: FaqItemProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-50"
        aria-expanded={isOpen}
        aria-controls={`faq-${question.replace(/\s+/g, '-').toLowerCase()}`}
      >
        <span className="font-medium text-text-primary">{question}</span>
        <ChevronDown 
          className={`w-5 h-5 text-text-secondary transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div 
          id={`faq-${question.replace(/\s+/g, '-').toLowerCase()}`}
          className="px-4 pb-3 text-sm text-text-secondary border-t border-gray-100"
        >
          {answer}
        </div>
      )}
    </div>
  )
}
 