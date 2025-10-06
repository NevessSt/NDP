'use client'

import { useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useLanguage } from '@/contexts/LanguageContext'
import { useAuth } from '@/contexts/AuthContext'
import {
  UserIcon,
  ShieldCheckIcon,
  BellIcon,
  GlobeAltIcon,
  EyeIcon,
  EyeSlashIcon,
  KeyIcon,
  DevicePhoneMobileIcon
} from '@heroicons/react/24/outline'

export default function SettingsPage() {
  const { t, changeLanguage, currentLanguage, availableLanguages } = useLanguage()
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [showPassword, setShowPassword] = useState(false)
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    breaches: true,
    ropaUpdates: true,
    systemAlerts: true
  })

  const tabs = [
    { id: 'profile', name: t('settings.tabs.profile'), icon: UserIcon },
    { id: 'security', name: t('settings.tabs.security'), icon: ShieldCheckIcon },
    { id: 'notifications', name: t('settings.tabs.notifications'), icon: BellIcon },
    { id: 'language', name: t('settings.tabs.language'), icon: GlobeAltIcon }
  ]

  const handleNotificationChange = (key: string) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key as keyof typeof prev]
    }))
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t('settings.title')}
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {t('settings.subtitle')}
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-x-5">
          {/* Sidebar */}
          <aside className="py-6 px-2 sm:px-6 lg:col-span-3 lg:py-0 lg:px-0">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`${
                    activeTab === tab.id
                      ? 'bg-primary-50 dark:bg-primary-900 border-primary-500 text-primary-700 dark:text-primary-200'
                      : 'border-transparent text-gray-900 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                  } group border-l-4 px-3 py-2 flex items-center text-sm font-medium w-full text-left`}
                >
                  <tab.icon
                    className={`${
                      activeTab === tab.id
                        ? 'text-primary-500'
                        : 'text-gray-400 group-hover:text-gray-500'
                    } flex-shrink-0 -ml-1 mr-3 h-6 w-6`}
                  />
                  <span className="truncate">{tab.name}</span>
                </button>
              ))}
            </nav>
          </aside>

          {/* Main content */}
          <div className="space-y-6 sm:px-6 lg:col-span-9 lg:px-0">
            {/* Profile Settings */}
            {activeTab === 'profile' && (
              <div className="bg-white dark:bg-gray-800 shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">
                    {t('settings.profile.title')}
                  </h3>
                  <div className="mt-6 grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                    <div className="sm:col-span-3">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        {t('settings.profile.firstName')}
                      </label>
                      <input
                        type="text"
                        defaultValue={user?.name?.split(' ')[0] || ''}
                        className="mt-1 block w-full border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        {t('settings.profile.lastName')}
                      </label>
                      <input
                        type="text"
                        defaultValue={user?.name?.split(' ')[1] || ''}
                        className="mt-1 block w-full border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        {t('settings.profile.email')}
                      </label>
                      <input
                        type="email"
                        defaultValue={user?.email || ''}
                        className="mt-1 block w-full border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        {t('settings.profile.department')}
                      </label>
                      <select className="mt-1 block w-full border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500">
                        <option>IT Department</option>
                        <option>HR Department</option>
                        <option>Finance Department</option>
                        <option>Marketing Department</option>
                      </select>
                    </div>
                  </div>
                  <div className="mt-6">
                    <button className="bg-primary-600 border border-transparent rounded-md shadow-sm py-2 px-4 inline-flex justify-center text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                      {t('settings.profile.save')}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                {/* Change Password */}
                <div className="bg-white dark:bg-gray-800 shadow rounded-lg">
                  <div className="px-4 py-5 sm:p-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">
                      {t('settings.security.changePassword')}
                    </h3>
                    <div className="mt-6 space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          {t('settings.security.currentPassword')}
                        </label>
                        <div className="mt-1 relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            className="block w-full border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 pr-10"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                          >
                            {showPassword ? (
                              <EyeSlashIcon className="h-5 w-5 text-gray-400" />
                            ) : (
                              <EyeIcon className="h-5 w-5 text-gray-400" />
                            )}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          {t('settings.security.newPassword')}
                        </label>
                        <input
                          type="password"
                          className="mt-1 block w-full border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          {t('settings.security.confirmPassword')}
                        </label>
                        <input
                          type="password"
                          className="mt-1 block w-full border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"
                        />
                      </div>
                    </div>
                    <div className="mt-6">
                      <button className="bg-primary-600 border border-transparent rounded-md shadow-sm py-2 px-4 inline-flex justify-center text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                        {t('settings.security.updatePassword')}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Two-Factor Authentication */}
                <div className="bg-white dark:bg-gray-800 shadow rounded-lg">
                  <div className="px-4 py-5 sm:p-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">
                      {t('settings.security.twoFactor')}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {t('settings.security.twoFactorDesc')}
                    </p>
                    <div className="mt-6 flex items-center justify-between">
                      <div className="flex items-center">
                        <KeyIcon className="h-5 w-5 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900 dark:text-white">
                          {t('settings.security.authenticatorApp')}
                        </span>
                      </div>
                      <button className="bg-primary-600 border border-transparent rounded-md shadow-sm py-2 px-4 inline-flex justify-center text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                        {t('settings.security.enable')}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notification Settings */}
            {activeTab === 'notifications' && (
              <div className="bg-white dark:bg-gray-800 shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">
                    {t('settings.notifications.title')}
                  </h3>
                  <div className="mt-6 space-y-6">
                    {/* Notification Methods */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                        {t('settings.notifications.methods')}
                      </h4>
                      <div className="mt-4 space-y-4">
                        {[
                          { key: 'email', label: t('settings.notifications.email'), icon: '📧' },
                          { key: 'push', label: t('settings.notifications.push'), icon: '🔔' },
                          { key: 'sms', label: t('settings.notifications.sms'), icon: '📱' }
                        ].map((method) => (
                          <div key={method.key} className="flex items-center justify-between">
                            <div className="flex items-center">
                              <span className="mr-2">{method.icon}</span>
                              <span className="text-sm text-gray-900 dark:text-white">
                                {method.label}
                              </span>
                            </div>
                            <button
                              onClick={() => handleNotificationChange(method.key)}
                              className={`${
                                notifications[method.key as keyof typeof notifications]
                                  ? 'bg-primary-600'
                                  : 'bg-gray-200 dark:bg-gray-600'
                              } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2`}
                            >
                              <span
                                className={`${
                                  notifications[method.key as keyof typeof notifications]
                                    ? 'translate-x-5'
                                    : 'translate-x-0'
                                } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
                              />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Notification Types */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                        {t('settings.notifications.types')}
                      </h4>
                      <div className="mt-4 space-y-4">
                        {[
                          { key: 'breaches', label: t('settings.notifications.breaches') },
                          { key: 'ropaUpdates', label: t('settings.notifications.ropaUpdates') },
                          { key: 'systemAlerts', label: t('settings.notifications.systemAlerts') }
                        ].map((type) => (
                          <div key={type.key} className="flex items-center justify-between">
                            <span className="text-sm text-gray-900 dark:text-white">
                              {type.label}
                            </span>
                            <button
                              onClick={() => handleNotificationChange(type.key)}
                              className={`${
                                notifications[type.key as keyof typeof notifications]
                                  ? 'bg-primary-600'
                                  : 'bg-gray-200 dark:bg-gray-600'
                              } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2`}
                            >
                              <span
                                className={`${
                                  notifications[type.key as keyof typeof notifications]
                                    ? 'translate-x-5'
                                    : 'translate-x-0'
                                } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
                              />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <button className="bg-primary-600 border border-transparent rounded-md shadow-sm py-2 px-4 inline-flex justify-center text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                      {t('settings.notifications.save')}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Language Settings */}
            {activeTab === 'language' && (
              <div className="bg-white dark:bg-gray-800 shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">
                    {t('settings.language.title')}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    {t('settings.language.subtitle')}
                  </p>
                  <div className="mt-6">
                    <div className="space-y-4">
                      {availableLanguages.map((lang) => (
                        <div key={lang.code} className="flex items-center">
                          <input
                            id={lang.code}
                            name="language"
                            type="radio"
                            checked={currentLanguage === lang.code}
                            onChange={() => changeLanguage(lang.code)}
                            className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                          />
                          <label htmlFor={lang.code} className="ml-3 block text-sm font-medium text-gray-700 dark:text-gray-300">
                            <span className="mr-2">{lang.flag}</span>
                            {lang.name}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}