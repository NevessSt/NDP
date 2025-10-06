'use client'

import { useState } from 'react'
import { Bot, MessageSquare, Zap } from 'lucide-react'
import AIAssistant from './AIAssistant'

export default function AIFloatingButton() {
  const [isAssistantOpen, setIsAssistantOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)

  const handleToggleAssistant = () => {
    if (isAssistantOpen && !isMinimized) {
      setIsAssistantOpen(false)
    } else {
      setIsAssistantOpen(true)
      setIsMinimized(false)
    }
  }

  const handleMinimize = () => {
    setIsMinimized(!isMinimized)
  }

  const handleClose = () => {
    setIsAssistantOpen(false)
    setIsMinimized(false)
  }

  return (
    <>
      {/* Floating Button */}
      {!isAssistantOpen && (
        <button
          onClick={handleToggleAssistant}
          className="fixed bottom-6 right-6 h-14 w-14 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-40 group"
        >
          <Bot className="h-6 w-6 group-hover:scale-110 transition-transform" />
          
          {/* Pulse animation */}
          <div className="absolute inset-0 rounded-full bg-primary-600 animate-ping opacity-20"></div>
          
          {/* Tooltip */}
          <div className="absolute right-full mr-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            AI Data Protection Assistant
            <div className="absolute top-1/2 left-full transform -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
          </div>
        </button>
      )}

      {/* Quick Action Indicators */}
      {!isAssistantOpen && (
        <div className="fixed bottom-24 right-6 space-y-2 z-30">
          {/* AI Analysis Available */}
          <div className="bg-white rounded-full p-2 shadow-lg border border-gray-200 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <Zap className="h-4 w-4 text-yellow-500" />
          </div>
          
          {/* Chat Available */}
          <div className="bg-white rounded-full p-2 shadow-lg border border-gray-200 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
            <MessageSquare className="h-4 w-4 text-blue-500" />
          </div>
        </div>
      )}

      {/* AI Assistant Component */}
      <AIAssistant
        isOpen={isAssistantOpen}
        onClose={handleClose}
        onMinimize={handleMinimize}
        isMinimized={isMinimized}
      />
    </>
  )
}