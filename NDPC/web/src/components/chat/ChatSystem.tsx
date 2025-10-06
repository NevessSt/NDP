'use client'

import { useState, useRef, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useLanguage } from '@/contexts/LanguageContext'
import {
  Send,
  Paperclip,
  Search,
  Phone,
  Video,
  MoreVertical,
  Users,
  Clock,
  CheckCheck,
  X,
  Minimize2,
  Maximize2,
  Archive,
  Star,
  AlertCircle,
} from 'lucide-react'

interface ChatMessage {
  id: string
  senderId: string
  senderName: string
  senderRole: 'dpo' | 'department' | 'user'
  content: string
  timestamp: Date
  type: 'text' | 'file' | 'system'
  status: 'sent' | 'delivered' | 'read'
  attachments?: {
    name: string
    size: string
    type: string
    url: string
  }[]
  isEncrypted: boolean
  auditLog: {
    action: string
    timestamp: Date
    details: string
  }[]
}

interface ChatRoom {
  id: string
  name: string
  type: 'direct' | 'group'
  participants: {
    id: string
    name: string
    role: 'dpo' | 'department' | 'user'
    status: 'online' | 'offline' | 'away'
    lastSeen?: Date
  }[]
  lastMessage?: ChatMessage
  unreadCount: number
  isArchived: boolean
  isPinned: boolean
  createdAt: Date
}

interface ChatSystemProps {
  isOpen: boolean
  onClose: () => void
  onMinimize?: () => void
  isMinimized?: boolean
}

export default function ChatSystem({ isOpen, onClose, onMinimize, isMinimized }: ChatSystemProps) {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Mock data - replace with actual API calls
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>([
    {
      id: '1',
      name: 'DPO - HR Department',
      type: 'direct',
      participants: [
        {
          id: 'dpo1',
          name: 'Sarah Johnson',
          role: 'dpo',
          status: 'online',
        },
        {
          id: 'hr1',
          name: 'HR Department',
          role: 'department',
          status: 'online',
        },
      ],
      lastMessage: {
        id: '1',
        senderId: 'hr1',
        senderName: 'HR Department',
        senderRole: 'department',
        content: 'I need clarification on the new employee data retention policy.',
        timestamp: new Date(Date.now() - 300000),
        type: 'text',
        status: 'read',
        isEncrypted: true,
        auditLog: [
          {
            action: 'message_sent',
            timestamp: new Date(Date.now() - 300000),
            details: 'Message sent to DPO regarding data retention policy',
          },
        ],
      },
      unreadCount: 0,
      isArchived: false,
      isPinned: true,
      createdAt: new Date(Date.now() - 86400000),
    },
    {
      id: '2',
      name: 'DPO - IT Department',
      type: 'direct',
      participants: [
        {
          id: 'dpo1',
          name: 'Sarah Johnson',
          role: 'dpo',
          status: 'online',
        },
        {
          id: 'it1',
          name: 'IT Department',
          role: 'department',
          status: 'away',
          lastSeen: new Date(Date.now() - 1800000),
        },
      ],
      lastMessage: {
        id: '2',
        senderId: 'dpo1',
        senderName: 'Sarah Johnson',
        senderRole: 'dpo',
        content: 'Please review the security assessment report I sent earlier.',
        timestamp: new Date(Date.now() - 3600000),
        type: 'text',
        status: 'delivered',
        isEncrypted: true,
        auditLog: [
          {
            action: 'message_sent',
            timestamp: new Date(Date.now() - 3600000),
            details: 'DPO sent security assessment follow-up',
          },
        ],
      },
      unreadCount: 2,
      isArchived: false,
      isPinned: false,
      createdAt: new Date(Date.now() - 172800000),
    },
    {
      id: '3',
      name: 'Data Protection Team',
      type: 'group',
      participants: [
        {
          id: 'dpo1',
          name: 'Sarah Johnson',
          role: 'dpo',
          status: 'online',
        },
        {
          id: 'hr1',
          name: 'HR Department',
          role: 'department',
          status: 'online',
        },
        {
          id: 'it1',
          name: 'IT Department',
          role: 'department',
          status: 'away',
        },
        {
          id: 'legal1',
          name: 'Legal Department',
          role: 'department',
          status: 'offline',
          lastSeen: new Date(Date.now() - 7200000),
        },
      ],
      lastMessage: {
        id: '3',
        senderId: 'legal1',
        senderName: 'Legal Department',
        senderRole: 'department',
        content: 'The GDPR compliance audit is scheduled for next week.',
        timestamp: new Date(Date.now() - 7200000),
        type: 'text',
        status: 'read',
        isEncrypted: true,
        auditLog: [
          {
            action: 'message_sent',
            timestamp: new Date(Date.now() - 7200000),
            details: 'Legal department announced compliance audit schedule',
          },
        ],
      },
      unreadCount: 0,
      isArchived: false,
      isPinned: false,
      createdAt: new Date(Date.now() - 259200000),
    },
  ])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (selectedRoom) {
      // Load messages for selected room
      loadMessages(selectedRoom)
    }
  }, [selectedRoom])

  const loadMessages = (roomId: string) => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      const mockMessages: ChatMessage[] = [
        {
          id: '1',
          senderId: 'hr1',
          senderName: 'HR Department',
          senderRole: 'department',
          content: 'Hello, I have a question about our employee data processing procedures.',
          timestamp: new Date(Date.now() - 3600000),
          type: 'text',
          status: 'read',
          isEncrypted: true,
          auditLog: [
            {
              action: 'message_sent',
              timestamp: new Date(Date.now() - 3600000),
              details: 'Initial inquiry about data processing procedures',
            },
          ],
        },
        {
          id: '2',
          senderId: 'dpo1',
          senderName: 'Sarah Johnson',
          senderRole: 'dpo',
          content: 'Hi! I\'d be happy to help. What specific aspect of the procedures would you like to discuss?',
          timestamp: new Date(Date.now() - 3540000),
          type: 'text',
          status: 'read',
          isEncrypted: true,
          auditLog: [
            {
              action: 'message_sent',
              timestamp: new Date(Date.now() - 3540000),
              details: 'DPO responded to inquiry',
            },
          ],
        },
        {
          id: '3',
          senderId: 'hr1',
          senderName: 'HR Department',
          senderRole: 'department',
          content: 'I need clarification on the new employee data retention policy. How long should we keep terminated employee records?',
          timestamp: new Date(Date.now() - 300000),
          type: 'text',
          status: 'read',
          isEncrypted: true,
          auditLog: [
            {
              action: 'message_sent',
              timestamp: new Date(Date.now() - 300000),
              details: 'Specific question about data retention policy',
            },
          ],
        },
      ]
      setMessages(mockMessages)
      setIsLoading(false)
    }, 500)
  }

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedRoom) return

    const message: ChatMessage = {
      id: Date.now().toString(),
      senderId: user?.id || 'current_user',
      senderName: user?.name || 'Current User',
      senderRole: user?.role || 'user',
      content: newMessage,
      timestamp: new Date(),
      type: 'text',
      status: 'sent',
      isEncrypted: true,
      auditLog: [
        {
          action: 'message_sent',
          timestamp: new Date(),
          details: `Message sent by ${user?.name} in room ${selectedRoom}`,
        },
      ],
    }

    setMessages(prev => [...prev, message])
    setNewMessage('')

    // Simulate message delivery
    setTimeout(() => {
      setMessages(prev =>
        prev.map(msg =>
          msg.id === message.id ? { ...msg, status: 'delivered' } : msg
        )
      )
    }, 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const filteredRooms = chatRooms.filter(room =>
    room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    room.participants.some(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const selectedRoomData = chatRooms.find(room => room.id === selectedRoom)

  if (!isOpen) return null

  return (
    <div className={`fixed ${isMinimized ? 'bottom-4 left-4 w-80 h-16' : 'bottom-4 left-4 w-[800px] h-[600px]'} bg-white rounded-lg shadow-2xl border border-gray-200 z-50 flex transition-all duration-300`}>
      {/* Chat Rooms Sidebar */}
      {!isMinimized && (
        <div className="w-80 border-r border-gray-200 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-tl-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <h3 className="font-semibold">Secure Chat</h3>
              </div>
              <div className="flex items-center space-x-2">
                {onMinimize && (
                  <button
                    onClick={onMinimize}
                    className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition-colors"
                  >
                    <Minimize2 className="h-4 w-4" />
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
            
            {/* Search */}
            <div className="mt-3 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-blue-200" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search conversations..."
                className="w-full pl-10 pr-4 py-2 bg-white bg-opacity-20 border border-blue-400 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              />
            </div>
          </div>

          {/* Chat Rooms List */}
          <div className="flex-1 overflow-y-auto">
            {filteredRooms.map((room) => (
              <div
                key={room.id}
                onClick={() => setSelectedRoom(room.id)}
                className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                  selectedRoom === room.id ? 'bg-blue-50 border-r-2 border-r-blue-600' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-medium text-gray-900 truncate">
                        {room.name}
                      </h4>
                      {room.isPinned && <Star className="h-3 w-3 text-yellow-500" />}
                      {room.type === 'group' && <Users className="h-3 w-3 text-gray-400" />}
                    </div>
                    
                    {room.lastMessage && (
                      <p className="text-xs text-gray-600 truncate mt-1">
                        {room.lastMessage.senderName}: {room.lastMessage.content}
                      </p>
                    )}
                    
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500">
                        {room.lastMessage?.timestamp.toLocaleTimeString()}
                      </span>
                      <div className="flex items-center space-x-1">
                        {room.lastMessage?.isEncrypted && (
                          <div className="h-2 w-2 bg-green-500 rounded-full" title="Encrypted" />
                        )}
                        {room.lastMessage?.status === 'read' && (
                          <CheckCheck className="h-3 w-3 text-blue-600" />
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {room.unreadCount > 0 && (
                    <div className="ml-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {room.unreadCount}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Chat Messages Area */}
      {!isMinimized && (
        <div className="flex-1 flex flex-col">
          {selectedRoomData ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{selectedRoomData.name}</h3>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <span>{selectedRoomData.participants.length} participants</span>
                        <span>•</span>
                        <span className="flex items-center">
                          <div className="h-2 w-2 bg-green-500 rounded-full mr-1" />
                          End-to-end encrypted
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                      <Phone className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                      <Video className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {isLoading ? (
                  <div className="flex items-center justify-center h-32">
                    <div className="spinner"></div>
                  </div>
                ) : (
                  messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.senderId === user?.id ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-[70%] ${
                          message.senderId === user?.id
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-900'
                        } rounded-lg p-3`}
                      >
                        {message.senderId !== user?.id && (
                          <div className="text-xs font-medium mb-1 opacity-70">
                            {message.senderName}
                          </div>
                        )}
                        
                        <div className="text-sm">{message.content}</div>
                        
                        <div className="flex items-center justify-between mt-2 text-xs opacity-70">
                          <span>{message.timestamp.toLocaleTimeString()}</span>
                          <div className="flex items-center space-x-1">
                            {message.isEncrypted && (
                              <div className="h-2 w-2 bg-current rounded-full opacity-50" />
                            )}
                            {message.senderId === user?.id && (
                              <div className="flex items-center">
                                {message.status === 'sent' && <Clock className="h-3 w-3" />}
                                {message.status === 'delivered' && <CheckCheck className="h-3 w-3" />}
                                {message.status === 'read' && <CheckCheck className="h-3 w-3 text-blue-300" />}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex items-end space-x-2">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Paperclip className="h-4 w-4" />
                  </button>
                  
                  <div className="flex-1">
                    <textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Type a secure message..."
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      rows={1}
                    />
                  </div>
                  
                  <button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className="p-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-lg transition-colors"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  multiple
                />
                
                <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                  <span>Press Enter to send, Shift+Enter for new line</span>
                  <div className="flex items-center space-x-1">
                    <div className="h-2 w-2 bg-green-500 rounded-full" />
                    <span>Encrypted & Audited</span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Select a conversation to start chatting</p>
                <p className="text-sm mt-1">All messages are encrypted and audited for compliance</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Minimized State */}
      {isMinimized && (
        <div className="flex items-center justify-between p-4 w-full">
          <div className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-blue-600" />
            <span className="font-medium text-gray-900">Secure Chat</span>
            {chatRooms.reduce((total, room) => total + room.unreadCount, 0) > 0 && (
              <div className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {chatRooms.reduce((total, room) => total + room.unreadCount, 0)}
              </div>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={onMinimize}
              className="p-1 text-gray-500 hover:text-gray-700 rounded transition-colors"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1 text-gray-500 hover:text-gray-700 rounded transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}