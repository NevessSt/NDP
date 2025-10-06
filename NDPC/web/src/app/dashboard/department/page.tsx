'use client'

import { useState, useEffect } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useAuth } from '@/contexts/AuthContext'
import { useLanguage } from '@/contexts/LanguageContext'
import {
  Upload,
  FileText,
  CheckCircle,
  AlertTriangle,
  Clock,
  BarChart3,
  TrendingUp,
  Activity,
  Plus,
  Eye,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts'

export default function DepartmentDashboard() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [loading, setLoading] = useState(true)

  // Mock data - replace with actual API calls
  const [dashboardData, setDashboardData] = useState({
    stats: {
      totalROPA: 23,
      pendingReviews: 2,
      complianceScore: 92,
      lastSubmission: '2 days ago',
    },
    recentSubmissions: [
      {
        id: 1,
        title: 'Employee Data Processing',
        type: 'ROPA',
        status: 'approved',
        submittedDate: '2024-01-15',
        aiScore: 95,
        feedback: 'Excellent compliance with GDPR requirements',
      },
      {
        id: 2,
        title: 'Customer Database Management',
        type: 'ROPA',
        status: 'pending',
        submittedDate: '2024-01-14',
        aiScore: 78,
        feedback: 'Minor improvements needed in data retention policy',
      },
      {
        id: 3,
        title: 'Marketing Data Collection',
        type: 'ROPA',
        status: 'needs_revision',
        submittedDate: '2024-01-12',
        aiScore: 65,
        feedback: 'Requires clarification on consent mechanisms',
      },
    ],
    submissionTrends: [
      { month: 'Jan', submissions: 3, approved: 2, pending: 1 },
      { month: 'Feb', submissions: 4, approved: 3, pending: 1 },
      { month: 'Mar', submissions: 5, approved: 4, pending: 1 },
      { month: 'Apr', submissions: 6, approved: 5, pending: 1 },
      { month: 'May', submissions: 3, approved: 2, pending: 1 },
      { month: 'Jun', submissions: 2, approved: 2, pending: 0 },
    ],
    complianceHistory: [
      { month: 'Jan', score: 85 },
      { month: 'Feb', score: 87 },
      { month: 'Mar', score: 89 },
      { month: 'Apr', score: 91 },
      { month: 'May', score: 90 },
      { month: 'Jun', score: 92 },
    ],
  })

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setLoading(false), 1000)
  }, [])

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
              {user?.department || 'Department'} Dashboard
            </h1>
            <p className="text-gray-600">Manage your data protection activities and compliance</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors">
              <Eye className="h-4 w-4 mr-2 inline" />
              View All ROPA
            </button>
            <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
              <Plus className="h-4 w-4 mr-2 inline" />
              New Submission
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total ROPA Records</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardData.stats.totalROPA}</p>
                <p className="text-sm text-green-600 flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  +2 this month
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
                <p className="text-sm font-medium text-gray-600">Pending Reviews</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardData.stats.pendingReviews}</p>
                <p className="text-sm text-yellow-600 flex items-center mt-1">
                  <Clock className="h-4 w-4 mr-1" />
                  Awaiting DPO review
                </p>
              </div>
              <div className="h-12 w-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Compliance Score</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardData.stats.complianceScore}%</p>
                <p className="text-sm text-green-600 flex items-center mt-1">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Excellent
                </p>
              </div>
              <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Last Submission</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardData.stats.lastSubmission}</p>
                <p className="text-sm text-gray-500 flex items-center mt-1">
                  <Upload className="h-4 w-4 mr-1" />
                  ROPA record
                </p>
              </div>
              <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Upload className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Submission Trends */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Submission Trends</h3>
              <BarChart3 className="h-5 w-5 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dashboardData.submissionTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="approved" fill="#22c55e" name="Approved" />
                <Bar dataKey="pending" fill="#f59e0b" name="Pending" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Compliance History */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Compliance Score History</h3>
              <Activity className="h-5 w-5 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dashboardData.complianceHistory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Submissions and AI Feedback */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Submissions */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Recent Submissions</h3>
              <FileText className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              {dashboardData.recentSubmissions.map((submission) => (
                <div key={submission.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">{submission.title}</h4>
                      <p className="text-xs text-gray-500 mt-1">
                        Submitted on {new Date(submission.submittedDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        submission.status === 'approved' ? 'bg-green-100 text-green-800' :
                        submission.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {submission.status === 'approved' ? (
                          <CheckCircle className="h-3 w-3 mr-1" />
                        ) : submission.status === 'pending' ? (
                          <Clock className="h-3 w-3 mr-1" />
                        ) : (
                          <AlertTriangle className="h-3 w-3 mr-1" />
                        )}
                        {submission.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">AI Score:</span>
                      <span className={`font-medium ${
                        submission.aiScore >= 90 ? 'text-green-600' :
                        submission.aiScore >= 70 ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {submission.aiScore}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div
                        className={`h-2 rounded-full ${
                          submission.aiScore >= 90 ? 'bg-green-500' :
                          submission.aiScore >= 70 ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${submission.aiScore}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-600 mt-2">{submission.feedback}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
              <Activity className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors group">
                <div className="flex items-center justify-center">
                  <Upload className="h-8 w-8 text-gray-400 group-hover:text-primary-600 mr-3" />
                  <div className="text-left">
                    <p className="text-sm font-medium text-gray-900 group-hover:text-primary-700">
                      Upload New ROPA Record
                    </p>
                    <p className="text-xs text-gray-500">
                      Submit a new Record of Processing Activities
                    </p>
                  </div>
                </div>
              </button>

              <button className="w-full p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <AlertTriangle className="h-6 w-6 text-yellow-600 mr-3" />
                  <div className="text-left">
                    <p className="text-sm font-medium text-gray-900">Report Data Breach</p>
                    <p className="text-xs text-gray-500">
                      Report a potential or confirmed data breach
                    </p>
                  </div>
                </div>
              </button>

              <button className="w-full p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <BarChart3 className="h-6 w-6 text-blue-600 mr-3" />
                  <div className="text-left">
                    <p className="text-sm font-medium text-gray-900">Generate Report</p>
                    <p className="text-xs text-gray-500">
                      Create compliance and activity reports
                    </p>
                  </div>
                </div>
              </button>

              <button className="w-full p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
                  <div className="text-left">
                    <p className="text-sm font-medium text-gray-900">Compliance Check</p>
                    <p className="text-xs text-gray-500">
                      Run AI-powered compliance assessment
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}