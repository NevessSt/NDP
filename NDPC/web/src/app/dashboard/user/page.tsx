'use client'

import { useState, useEffect } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useAuth } from '@/contexts/AuthContext'
import { useLanguage } from '@/contexts/LanguageContext'
import {
  Shield,
  FileText,
  AlertCircle,
  MessageSquare,
  Download,
  Eye,
  Send,
  Calendar,
  Clock,
  CheckCircle,
  Info,
  ExternalLink,
} from 'lucide-react'

export default function UserDashboard() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [loading, setLoading] = useState(true)
  const [showReportForm, setShowReportForm] = useState(false)
  const [reportForm, setReportForm] = useState({
    type: 'privacy_concern',
    subject: '',
    description: '',
    priority: 'medium',
  })

  // Mock data - replace with actual API calls
  const [dashboardData, setDashboardData] = useState({
    stats: {
      policiesRead: 12,
      requestsSubmitted: 3,
      lastActivity: '5 days ago',
      complianceTraining: 85,
    },
    recentPolicies: [
      {
        id: 1,
        title: 'Data Protection Policy Update',
        type: 'Policy Update',
        publishedDate: '2024-01-15',
        status: 'new',
        description: 'Updated privacy policy reflecting new GDPR requirements',
      },
      {
        id: 2,
        title: 'Employee Data Handling Guidelines',
        type: 'Guidelines',
        publishedDate: '2024-01-10',
        status: 'read',
        description: 'Best practices for handling personal data in the workplace',
      },
      {
        id: 3,
        title: 'Incident Reporting Procedures',
        type: 'Procedure',
        publishedDate: '2024-01-08',
        status: 'read',
        description: 'Step-by-step guide for reporting data protection incidents',
      },
    ],
    myRequests: [
      {
        id: 1,
        type: 'Data Access Request',
        subject: 'Request for personal data copy',
        status: 'completed',
        submittedDate: '2024-01-10',
        completedDate: '2024-01-12',
      },
      {
        id: 2,
        type: 'Privacy Concern',
        subject: 'Unauthorized data sharing concern',
        status: 'in_progress',
        submittedDate: '2024-01-14',
        completedDate: null,
      },
      {
        id: 3,
        type: 'Data Deletion Request',
        subject: 'Request to delete old account data',
        status: 'pending',
        submittedDate: '2024-01-16',
        completedDate: null,
      },
    ],
    trainingModules: [
      {
        id: 1,
        title: 'GDPR Fundamentals',
        progress: 100,
        completed: true,
        duration: '30 min',
      },
      {
        id: 2,
        title: 'Data Security Best Practices',
        progress: 75,
        completed: false,
        duration: '45 min',
      },
      {
        id: 3,
        title: 'Privacy by Design',
        progress: 0,
        completed: false,
        duration: '25 min',
      },
    ],
  })

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setLoading(false), 1000)
  }, [])

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Report submitted:', reportForm)
    setShowReportForm(false)
    setReportForm({
      type: 'privacy_concern',
      subject: '',
      description: '',
      priority: 'medium',
    })
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="spinner"></div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Welcome, {user?.name || 'User'}
            </h1>
            <p className="text-gray-600">Stay informed about data protection policies and submit requests</p>
          </div>
          <button
            onClick={() => setShowReportForm(true)}
            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <MessageSquare className="h-4 w-4 mr-2 inline" />
            Report Issue
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Policies Read</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardData.stats.policiesRead}</p>
                <p className="text-sm text-green-600 flex items-center mt-1">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Up to date
                </p>
              </div>
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Requests Submitted</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardData.stats.requestsSubmitted}</p>
                <p className="text-sm text-blue-600 flex items-center mt-1">
                  <MessageSquare className="h-4 w-4 mr-1" />
                  1 pending
                </p>
              </div>
              <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Send className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Training Progress</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardData.stats.complianceTraining}%</p>
                <p className="text-sm text-yellow-600 flex items-center mt-1">
                  <Clock className="h-4 w-4 mr-1" />
                  In progress
                </p>
              </div>
              <div className="h-12 w-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Last Activity</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardData.stats.lastActivity}</p>
                <p className="text-sm text-gray-500 flex items-center mt-1">
                  <Calendar className="h-4 w-4 mr-1" />
                  Policy review
                </p>
              </div>
              <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Eye className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Policies */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Recent Policy Updates</h3>
              <FileText className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              {dashboardData.recentPolicies.map((policy) => (
                <div key={policy.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="text-sm font-medium text-gray-900">{policy.title}</h4>
                        {policy.status === 'new' && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            New
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {policy.type} • Published {new Date(policy.publishedDate).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-gray-600 mt-2">{policy.description}</p>
                    </div>
                    <button className="ml-4 p-2 text-gray-400 hover:text-gray-600">
                      <ExternalLink className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-center text-sm text-primary-600 hover:text-primary-700 font-medium">
              View All Policies
            </button>
          </div>

          {/* My Requests */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">My Requests</h3>
              <MessageSquare className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              {dashboardData.myRequests.map((request) => (
                <div key={request.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="text-sm font-medium text-gray-900">{request.subject}</h4>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          request.status === 'completed' ? 'bg-green-100 text-green-800' :
                          request.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {request.status === 'completed' ? (
                            <CheckCircle className="h-3 w-3 mr-1" />
                          ) : request.status === 'in_progress' ? (
                            <Clock className="h-3 w-3 mr-1" />
                          ) : (
                            <AlertCircle className="h-3 w-3 mr-1" />
                          )}
                          {request.status.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {request.type} • Submitted {new Date(request.submittedDate).toLocaleDateString()}
                      </p>
                      {request.completedDate && (
                        <p className="text-xs text-green-600 mt-1">
                          Completed {new Date(request.completedDate).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-center text-sm text-primary-600 hover:text-primary-700 font-medium">
              View All Requests
            </button>
          </div>
        </div>

        {/* Training Modules */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Compliance Training</h3>
            <Shield className="h-5 w-5 text-gray-400" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {dashboardData.trainingModules.map((module) => (
              <div key={module.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-900">{module.title}</h4>
                  {module.completed && (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  )}
                </div>
                <p className="text-xs text-gray-500 mb-3">{module.duration}</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    className={`h-2 rounded-full ${
                      module.completed ? 'bg-green-500' : 'bg-blue-500'
                    }`}
                    style={{ width: `${module.progress}%` }}
                  ></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">{module.progress}% complete</span>
                  <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                    {module.completed ? 'Review' : 'Continue'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
              <Download className="h-6 w-6 text-blue-600 mb-2" />
              <p className="text-sm font-medium text-gray-900">Download My Data</p>
              <p className="text-xs text-gray-500">Request a copy of your personal data</p>
            </button>

            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
              <AlertCircle className="h-6 w-6 text-red-600 mb-2" />
              <p className="text-sm font-medium text-gray-900">Report Concern</p>
              <p className="text-xs text-gray-500">Report a privacy or data protection issue</p>
            </button>

            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
              <FileText className="h-6 w-6 text-green-600 mb-2" />
              <p className="text-sm font-medium text-gray-900">View Policies</p>
              <p className="text-xs text-gray-500">Read current data protection policies</p>
            </button>

            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
              <Shield className="h-6 w-6 text-purple-600 mb-2" />
              <p className="text-sm font-medium text-gray-900">Training Center</p>
              <p className="text-xs text-gray-500">Complete compliance training modules</p>
            </button>
          </div>
        </div>

        {/* Report Form Modal */}
        {showReportForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Report Issue</h3>
                <button
                  onClick={() => setShowReportForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
              <form onSubmit={handleReportSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Issue Type
                  </label>
                  <select
                    value={reportForm.type}
                    onChange={(e) => setReportForm({ ...reportForm, type: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="privacy_concern">Privacy Concern</option>
                    <option value="data_breach">Data Breach</option>
                    <option value="access_request">Data Access Request</option>
                    <option value="deletion_request">Data Deletion Request</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={reportForm.subject}
                    onChange={(e) => setReportForm({ ...reportForm, subject: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Brief description of the issue"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={reportForm.description}
                    onChange={(e) => setReportForm({ ...reportForm, description: e.target.value })}
                    rows={4}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Provide detailed information about the issue"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Priority
                  </label>
                  <select
                    value={reportForm.priority}
                    onChange={(e) => setReportForm({ ...reportForm, priority: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowReportForm(false)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                  >
                    Submit Report
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}