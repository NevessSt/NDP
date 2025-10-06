'use client'

import { useState, useRef, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useLanguage } from '@/contexts/LanguageContext'
import {
  Bot,
  Send,
  Upload,
  FileText,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  Brain,
  Shield,
  X,
  Minimize2,
  Maximize2,
  MessageSquare,
} from 'lucide-react'

interface Message {
  id: string
  type: 'user' | 'ai'
  content: string
  timestamp: Date
  metadata?: {
    riskScore?: number
    vulnerabilities?: string[]
    suggestions?: string[]
    documentType?: string
  }
}

interface AIAssistantProps {
  isOpen: boolean
  onClose: () => void
  onMinimize?: () => void
  isMinimized?: boolean
}

export default function AIAssistant({ isOpen, onClose, onMinimize, isMinimized }: AIAssistantProps) {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: `Hello ${user?.name || 'there'}! I'm your AI Data Protection Assistant. I can help you with:

• Document vulnerability scanning
• GDPR compliance analysis
• Risk assessment and scoring
• Data protection best practices
• Breach impact analysis

How can I assist you today?`,
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputMessage.trim() && !uploadedFile) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: uploadedFile 
        ? `Uploaded file: ${uploadedFile.name}${inputMessage ? `\n\n${inputMessage}` : ''}`
        : inputMessage,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsLoading(true)

    // Simulate AI processing
    setTimeout(() => {
      const aiResponse = generateAIResponse(userMessage.content, uploadedFile)
      setMessages(prev => [...prev, aiResponse])
      setIsLoading(false)
      setUploadedFile(null)
    }, 2000)
  }

  const generateAIResponse = (userInput: string, file?: File | null): Message => {
    const responses = {
      document_analysis: {
        content: `I've analyzed your document and found the following:

**Risk Assessment: Medium (Score: 72/100)**

**Vulnerabilities Detected:**
• Missing data retention policy specification
• Unclear consent mechanism for data collection
• No mention of data subject rights procedures

**Recommendations:**
• Add explicit data retention periods (GDPR Art. 5)
• Implement clear consent collection mechanisms
• Include data subject rights contact information
• Consider data minimization principles

**Compliance Status:** 
✅ Legal basis identified
✅ Data categories specified
⚠️ Retention policy needs clarification
❌ Missing DPO contact information

Would you like me to provide specific templates or examples for any of these areas?`,
        metadata: {
          riskScore: 72,
          vulnerabilities: [
            'Missing data retention policy',
            'Unclear consent mechanism',
            'No data subject rights procedures'
          ],
          suggestions: [
            'Add explicit retention periods',
            'Implement clear consent collection',
            'Include DPO contact information'
          ],
          documentType: 'ROPA Record'
        }
      },
      general_query: {
        content: `Based on your query, here's what I can help you with:

**GDPR Compliance Guidance:**
• Data processing must have a lawful basis (Art. 6)
• Implement privacy by design principles
• Ensure data subject rights are respected
• Maintain proper documentation (ROPA)

**Best Practices:**
• Regular compliance audits
• Staff training on data protection
• Incident response procedures
• Data breach notification protocols

**Risk Mitigation:**
• Conduct Data Protection Impact Assessments (DPIA)
• Implement appropriate technical and organizational measures
• Regular security assessments
• Vendor due diligence

Would you like me to elaborate on any specific aspect?`,
        metadata: {
          riskScore: 85,
          suggestions: [
            'Conduct regular compliance audits',
            'Implement staff training programs',
            'Establish incident response procedures'
          ]
        }
      }
    }

    const isDocumentUpload = file !== null
    const responseType = isDocumentUpload ? 'document_analysis' : 'general_query'
    const response = responses[responseType]

    return {
      id: Date.now().toString(),
      type: 'ai',
      content: response.content,
      timestamp: new Date(),
      metadata: response.metadata,
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setUploadedFile(file)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  if (!isOpen) return null

  return (
    <div className={`fixed ${isMinimized ? 'bottom-4 right-4 w-80 h-16' : 'bottom-4 right-4 w-96 h-[600px]'} bg-white rounded-lg shadow-2xl border border-gray-200 z-50 flex flex-col transition-all duration-300`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-t-lg">
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">AI Data Protection Assistant</h3>
            {!isMinimized && (
              <p className="text-xs text-primary-100">Powered by advanced AI</p>
            )}
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {onMinimize && (
            <button
              onClick={onMinimize}
              className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition-colors"
            >
              {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.type === 'user'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <div className="whitespace-pre-wrap text-sm">{message.content}</div>
                  
                  {/* AI Metadata */}
                  {message.type === 'ai' && message.metadata && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      {message.metadata.riskScore && (
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-medium text-gray-600">Risk Score:</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${
                                  message.metadata.riskScore >= 80 ? 'bg-green-500' :
                                  message.metadata.riskScore >= 60 ? 'bg-yellow-500' :
                                  'bg-red-500'
                                }`}
                                style={{ width: `${message.metadata.riskScore}%` }}
                              ></div>
                            </div>
                            <span className="text-xs font-medium text-gray-700">
                              {message.metadata.riskScore}/100
                            </span>
                          </div>
                        </div>
                      )}
                      
                      {message.metadata.vulnerabilities && (
                        <div className="mb-2">
                          <span className="text-xs font-medium text-red-600 flex items-center">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Vulnerabilities Found: {message.metadata.vulnerabilities.length}
                          </span>
                        </div>
                      )}
                      
                      {message.metadata.suggestions && (
                        <div>
                          <span className="text-xs font-medium text-blue-600 flex items-center">
                            <Zap className="h-3 w-3 mr-1" />
                            AI Suggestions: {message.metadata.suggestions.length}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                  
                  <div className="text-xs opacity-70 mt-2">
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 p-3 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-xs text-gray-500">AI is analyzing...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* File Upload Preview */}
          {uploadedFile && (
            <div className="px-4 py-2 bg-blue-50 border-t border-blue-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-blue-800 truncate">{uploadedFile.name}</span>
                </div>
                <button
                  onClick={() => setUploadedFile(null)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-end space-x-2">
              <div className="flex-1">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about data protection, upload documents for analysis..."
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                  rows={2}
                />
              </div>
              <div className="flex flex-col space-y-2">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Upload document"
                >
                  <Upload className="h-4 w-4" />
                </button>
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() && !uploadedFile}
                  className="p-2 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white rounded-lg transition-colors"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileUpload}
              accept=".pdf,.doc,.docx,.txt"
              className="hidden"
            />
            
            <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
              <span>Press Enter to send, Shift+Enter for new line</span>
              <div className="flex items-center space-x-1">
                <Brain className="h-3 w-3" />
                <span>AI-Powered</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}