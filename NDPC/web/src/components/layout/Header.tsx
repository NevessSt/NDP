'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useLanguage } from '@/contexts/LanguageContext'
import {
  Bell,
  Search,
  Globe,
  User,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react'
import { Menu as HeadlessMenu, Transition } from '@headlessui/react'
import { Fragment } from 'react'
import clsx from 'clsx'

interface HeaderProps {
  onMenuToggle: () => void
  isMobileMenuOpen: boolean
}

export default function Header({ onMenuToggle, isMobileMenuOpen }: HeaderProps) {
  const { user, logout } = useAuth()
  const { t, changeLanguage, availableLanguages, currentLanguage } = useLanguage()
  const [searchQuery, setSearchQuery] = useState('')

  const notifications = [
    {
      id: 1,
      title: 'New ROPA submission',
      message: 'IT Department submitted a new ROPA record',
      time: '5 min ago',
      unread: true,
    },
    {
      id: 2,
      title: 'Breach alert',
      message: 'Potential data breach detected in system logs',
      time: '1 hour ago',
      unread: true,
    },
    {
      id: 3,
      title: 'Compliance reminder',
      message: 'Monthly compliance report due in 3 days',
      time: '2 hours ago',
      unread: false,
    },
  ]

  const unreadCount = notifications.filter(n => n.unread).length

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left side - Mobile menu toggle and search */}
        <div className="flex items-center flex-1">
          <button
            onClick={onMenuToggle}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors md:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5 text-gray-600" />
            ) : (
              <Menu className="h-5 w-5 text-gray-600" />
            )}
          </button>

          {/* Search */}
          <div className="relative ml-4 flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder={t('common.search')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Right side - Language, Notifications, User menu */}
        <div className="flex items-center space-x-4">
          {/* Language Selector */}
          <HeadlessMenu as="div" className="relative">
            <HeadlessMenu.Button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <Globe className="h-5 w-5 text-gray-600" />
            </HeadlessMenu.Button>
            <Transition
              as={Fragment}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <HeadlessMenu.Items className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 focus:outline-none z-50">
                <div className="py-1">
                  {availableLanguages.map((lang) => (
                    <HeadlessMenu.Item key={lang.code}>
                      {({ active }) => (
                        <button
                          onClick={() => changeLanguage(lang.code)}
                          className={clsx(
                            'flex items-center w-full px-4 py-2 text-sm',
                            active ? 'bg-gray-100' : '',
                            currentLanguage === lang.code ? 'text-primary-600 font-medium' : 'text-gray-700'
                          )}
                        >
                          <span className="mr-3">{lang.flag}</span>
                          {lang.name}
                        </button>
                      )}
                    </HeadlessMenu.Item>
                  ))}
                </div>
              </HeadlessMenu.Items>
            </Transition>
          </HeadlessMenu>

          {/* Notifications */}
          <HeadlessMenu as="div" className="relative">
            <HeadlessMenu.Button className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative">
              <Bell className="h-5 w-5 text-gray-600" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </HeadlessMenu.Button>
            <Transition
              as={Fragment}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <HeadlessMenu.Items className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 focus:outline-none z-50">
                <div className="py-2">
                  <div className="px-4 py-2 border-b border-gray-200">
                    <h3 className="text-sm font-medium text-gray-900">Notifications</h3>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.map((notification) => (
                      <HeadlessMenu.Item key={notification.id}>
                        {({ active }) => (
                          <div
                            className={clsx(
                              'px-4 py-3 border-b border-gray-100 last:border-b-0',
                              active ? 'bg-gray-50' : '',
                              notification.unread ? 'bg-blue-50' : ''
                            )}
                          >
                            <div className="flex items-start">
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900">
                                  {notification.title}
                                </p>
                                <p className="text-sm text-gray-600 mt-1">
                                  {notification.message}
                                </p>
                                <p className="text-xs text-gray-400 mt-1">
                                  {notification.time}
                                </p>
                              </div>
                              {notification.unread && (
                                <div className="h-2 w-2 bg-blue-500 rounded-full mt-2"></div>
                              )}
                            </div>
                          </div>
                        )}
                      </HeadlessMenu.Item>
                    ))}
                  </div>
                  <div className="px-4 py-2 border-t border-gray-200">
                    <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                      View all notifications
                    </button>
                  </div>
                </div>
              </HeadlessMenu.Items>
            </Transition>
          </HeadlessMenu>

          {/* User Menu */}
          <HeadlessMenu as="div" className="relative">
            <HeadlessMenu.Button className="flex items-center p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                <span className="text-primary-600 font-semibold text-sm">
                  {user?.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="ml-2 hidden sm:block text-left">
                <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
            </HeadlessMenu.Button>
            <Transition
              as={Fragment}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <HeadlessMenu.Items className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 focus:outline-none z-50">
                <div className="py-1">
                  <HeadlessMenu.Item>
                    {({ active }) => (
                      <button
                        className={clsx(
                          'flex items-center w-full px-4 py-2 text-sm text-gray-700',
                          active ? 'bg-gray-100' : ''
                        )}
                      >
                        <User className="h-4 w-4 mr-3" />
                        Profile
                      </button>
                    )}
                  </HeadlessMenu.Item>
                  <HeadlessMenu.Item>
                    {({ active }) => (
                      <button
                        className={clsx(
                          'flex items-center w-full px-4 py-2 text-sm text-gray-700',
                          active ? 'bg-gray-100' : ''
                        )}
                      >
                        <Settings className="h-4 w-4 mr-3" />
                        {t('nav.settings')}
                      </button>
                    )}
                  </HeadlessMenu.Item>
                  <div className="border-t border-gray-100"></div>
                  <HeadlessMenu.Item>
                    {({ active }) => (
                      <button
                        onClick={logout}
                        className={clsx(
                          'flex items-center w-full px-4 py-2 text-sm text-red-600',
                          active ? 'bg-gray-100' : ''
                        )}
                      >
                        <LogOut className="h-4 w-4 mr-3" />
                        {t('nav.logout')}
                      </button>
                    )}
                  </HeadlessMenu.Item>
                </div>
              </HeadlessMenu.Items>
            </Transition>
          </HeadlessMenu>
        </div>
      </div>
    </header>
  )
}