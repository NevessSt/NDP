'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { useLanguage } from '@/contexts/LanguageContext'
import ChatSystem from '@/components/chat/ChatSystem'
import {
  Shield,
  LayoutDashboard,
  FileText,
  AlertTriangle,
  CheckSquare,
  BarChart3,
  MessageSquare,
  Settings,
  ChevronLeft,
  ChevronRight,
  Users,
  Upload,
  Eye,
  HelpCircle,
} from 'lucide-react'
import {
  HomeIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  UserGroupIcon,
  Cog6ToothIcon,
  ChatBubbleLeftRightIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'
import clsx from 'clsx'

interface SidebarProps {
  isCollapsed: boolean
  onToggle: () => void
}

export default function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const { user } = useAuth()
  const { t } = useLanguage()
  const pathname = usePathname()

  const getNavigationItems = () => {
    const baseItems = [
      {
        name: t('nav.dashboard'),
        href: `/${user?.role}`,
        icon: HomeIcon,
        roles: ['dpo', 'department', 'user'],
      },
      {
        name: t('nav.analytics'),
        href: '/analytics',
        icon: ChartBarIcon,
        roles: ['dpo', 'department', 'user'],
      },
    ]

    const dpoItems = [
      {
        name: t('nav.ropa'),
        href: '/dashboard/dpo/ropa',
        icon: FileText,
        roles: ['dpo'],
      },
      {
        name: t('nav.breaches'),
        href: '/dashboard/dpo/breaches',
        icon: AlertTriangle,
        roles: ['dpo'],
      },
      {
        name: t('nav.compliance'),
        href: '/dashboard/dpo/compliance',
        icon: CheckSquare,
        roles: ['dpo'],
      },
      {
        name: t('nav.analytics'),
        href: '/dashboard/dpo/analytics',
        icon: BarChart3,
        roles: ['dpo'],
      },
      {
        name: 'Departments',
        href: '/dashboard/dpo/departments',
        icon: Users,
        roles: ['dpo'],
      },
    ]

    const departmentItems = [
      {
        name: t('nav.ropa'),
        href: '/dashboard/department/ropa',
        icon: FileText,
        roles: ['department'],
      },
      {
        name: 'Upload Documents',
        href: '/dashboard/department/upload',
        icon: Upload,
        roles: ['department'],
      },
      {
        name: t('nav.reports'),
        href: '/dashboard/department/reports',
        icon: BarChart3,
        roles: ['department'],
      },
      {
        name: 'AI Feedback',
        href: '/dashboard/department/ai-feedback',
        icon: CheckSquare,
        roles: ['department'],
      },
    ]

    const userItems = [
      {
        name: 'Policies',
        href: '/dashboard/user/policies',
        icon: Eye,
        roles: ['user'],
      },
      {
        name: 'Data Requests',
        href: '/dashboard/user/requests',
        icon: FileText,
        roles: ['user'],
      },
      {
        name: 'Report Issue',
        href: '/dashboard/user/report',
        icon: AlertTriangle,
        roles: ['user'],
      },
      {
        name: 'Help',
        href: '/dashboard/user/help',
        icon: HelpCircle,
        roles: ['user'],
      },
    ]

    const commonItems = [
      {
        name: t('nav.chat'),
        href: '/dashboard/chat',
        icon: MessageSquare,
        roles: ['dpo', 'department', 'user'],
      },
      {
        name: t('nav.settings'),
        href: '/dashboard/settings',
        icon: Settings,
        roles: ['dpo', 'department', 'user'],
      },
    ]

    let items = [...baseItems]

    if (user?.role === 'dpo') {
      items = [...items, ...dpoItems]
    } else if (user?.role === 'department') {
      items = [...items, ...departmentItems]
    } else if (user?.role === 'user') {
      items = [...items, ...userItems]
    }

    items = [...items, ...commonItems]

    return items.filter(item => item.roles.includes(user?.role || ''))
  }

  const [showChat, setShowChat] = useState(false)
  const [isChatMinimized, setIsChatMinimized] = useState(false)

  const navigationItems = getNavigationItems()

  return (
    <div
      className={clsx(
        'bg-white shadow-lg border-r border-gray-200 transition-all duration-300 ease-in-out flex flex-col',
        isCollapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className={clsx('flex items-center', isCollapsed && 'justify-center')}>
          <Shield className="h-8 w-8 text-primary-600 flex-shrink-0" />
          {!isCollapsed && (
            <div className="ml-3">
              <h1 className="text-lg font-bold text-gray-900">NDPC</h1>
              <p className="text-xs text-gray-500">Data Protection</p>
            </div>
          )}
        </div>
        <button
          onClick={onToggle}
          className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
        >
          {isCollapsed ? (
            <ChevronRight className="h-5 w-5 text-gray-500" />
          ) : (
            <ChevronLeft className="h-5 w-5 text-gray-500" />
          )}
        </button>
      </div>

      {/* User Info */}
      {!isCollapsed && user && (
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center">
            <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
              <span className="text-primary-600 font-semibold text-sm">
                {user.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">{user.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user.role}</p>
              {user.department && (
                <p className="text-xs text-gray-400">{user.department}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={item.onClick}
              className={clsx(
                'flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary-100 text-primary-700 border-r-2 border-primary-600'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
                isCollapsed && 'justify-center'
              )}
              title={isCollapsed ? item.name : undefined}
            >
              <Icon className={clsx('h-5 w-5 flex-shrink-0', !isCollapsed && 'mr-3')} />
              {!isCollapsed && <span>{item.name}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        {!isCollapsed && (
          <div className="text-xs text-gray-500 text-center">
            <p>© 2024 NDPC</p>
            <p>v1.0.0</p>
          </div>
        )}
      </div>

      {/* Chat System */}
      <ChatSystem
        isOpen={showChat}
        onClose={() => setShowChat(false)}
        onMinimize={() => setIsChatMinimized(!isChatMinimized)}
        isMinimized={isChatMinimized}
      />
    </>
  )
}