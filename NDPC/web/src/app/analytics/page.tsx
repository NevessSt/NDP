'use client'

import { useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useLanguage } from '@/contexts/LanguageContext'
import { useAuth } from '@/contexts/AuthContext'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts'
import {
  ChartBarIcon,
  DocumentChartBarIcon,
  ExclamationTriangleIcon,
  ShieldCheckIcon,
  TrendingUpIcon,
  CalendarIcon
} from '@heroicons/react/24/outline'

const COLORS = ['#3B82F6', '#EF4444', '#F59E0B', '#10B981', '#8B5CF6', '#F97316']

// Mock data for analytics
const ropaSubmissionTrends = [
  { month: 'Jan', submissions: 45, approved: 38, rejected: 7 },
  { month: 'Feb', submissions: 52, approved: 47, rejected: 5 },
  { month: 'Mar', submissions: 48, approved: 42, rejected: 6 },
  { month: 'Apr', submissions: 61, approved: 55, rejected: 6 },
  { month: 'May', submissions: 55, approved: 51, rejected: 4 },
  { month: 'Jun', submissions: 67, approved: 62, rejected: 5 }
]

const breachAnalysis = [
  { type: 'Data Leak', count: 12, severity: 'High' },
  { type: 'Unauthorized Access', count: 8, severity: 'Medium' },
  { type: 'System Breach', count: 5, severity: 'Critical' },
  { type: 'Phishing', count: 15, severity: 'Medium' },
  { type: 'Malware', count: 7, severity: 'High' }
]

const complianceStatus = [
  { name: 'GDPR Compliant', value: 85, color: '#10B981' },
  { name: 'Partially Compliant', value: 12, color: '#F59E0B' },
  { name: 'Non-Compliant', value: 3, color: '#EF4444' }
]

const riskDistribution = [
  { department: 'HR', low: 15, medium: 8, high: 3, critical: 1 },
  { department: 'Finance', low: 12, medium: 12, high: 5, critical: 2 },
  { department: 'IT', low: 20, medium: 6, high: 4, critical: 1 },
  { department: 'Marketing', low: 18, medium: 9, high: 2, critical: 0 },
  { department: 'Operations', low: 16, medium: 7, high: 3, critical: 1 }
]

const monthlyTrends = [
  { month: 'Jan', incidents: 12, resolved: 10, pending: 2 },
  { month: 'Feb', incidents: 8, resolved: 7, pending: 1 },
  { month: 'Mar', incidents: 15, resolved: 13, pending: 2 },
  { month: 'Apr', incidents: 6, resolved: 6, pending: 0 },
  { month: 'May', incidents: 9, resolved: 8, pending: 1 },
  { month: 'Jun', incidents: 4, resolved: 4, pending: 0 }
]

export default function AnalyticsPage() {
  const { t } = useLanguage()
  const { user } = useAuth()
  const [selectedTimeRange, setSelectedTimeRange] = useState('6months')

  const timeRanges = [
    { value: '1month', label: t('analytics.timeRange.1month') },
    { value: '3months', label: t('analytics.timeRange.3months') },
    { value: '6months', label: t('analytics.timeRange.6months') },
    { value: '1year', label: t('analytics.timeRange.1year') }
  ]

  const statCards = [
    {
      title: t('analytics.stats.totalROPA'),
      value: '324',
      change: '+12%',
      changeType: 'positive',
      icon: DocumentChartBarIcon
    },
    {
      title: t('analytics.stats.activeBreaches'),
      value: '3',
      change: '-25%',
      changeType: 'positive',
      icon: ExclamationTriangleIcon
    },
    {
      title: t('analytics.stats.complianceScore'),
      value: '94%',
      change: '+3%',
      changeType: 'positive',
      icon: ShieldCheckIcon
    },
    {
      title: t('analytics.stats.riskReduction'),
      value: '18%',
      change: '+5%',
      changeType: 'positive',
      icon: TrendingUpIcon
    }
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {t('analytics.title')}
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {t('analytics.subtitle')}
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <select
              value={selectedTimeRange}
              onChange={(e) => setSelectedTimeRange(e.target.value)}
              className="rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-primary-500 focus:ring-primary-500"
            >
              {timeRanges.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((stat, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg bg-white dark:bg-gray-800 px-4 py-5 shadow sm:px-6"
            >
              <dt>
                <div className="absolute rounded-md bg-primary-500 p-3">
                  <stat.icon className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                <p className="ml-16 truncate text-sm font-medium text-gray-500 dark:text-gray-400">
                  {stat.title}
                </p>
              </dt>
              <dd className="ml-16 flex items-baseline">
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
                <p
                  className={`ml-2 flex items-baseline text-sm font-semibold ${
                    stat.changeType === 'positive'
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}
                >
                  {stat.change}
                </p>
              </dd>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* ROPA Submission Trends */}
          <div className="rounded-lg bg-white dark:bg-gray-800 p-6 shadow">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              {t('analytics.charts.ropaSubmissions')}
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ropaSubmissionTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="submissions" fill="#3B82F6" name="Total" />
                <Bar dataKey="approved" fill="#10B981" name="Approved" />
                <Bar dataKey="rejected" fill="#EF4444" name="Rejected" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Compliance Status */}
          <div className="rounded-lg bg-white dark:bg-gray-800 p-6 shadow">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              {t('analytics.charts.complianceStatus')}
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={complianceStatus}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {complianceStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Breach Analysis */}
          <div className="rounded-lg bg-white dark:bg-gray-800 p-6 shadow">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              {t('analytics.charts.breachAnalysis')}
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={breachAnalysis} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="type" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="count" fill="#F59E0B" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Risk Distribution by Department */}
          <div className="rounded-lg bg-white dark:bg-gray-800 p-6 shadow">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              {t('analytics.charts.riskDistribution')}
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={riskDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="low" stackId="a" fill="#10B981" name="Low" />
                <Bar dataKey="medium" stackId="a" fill="#F59E0B" name="Medium" />
                <Bar dataKey="high" stackId="a" fill="#EF4444" name="High" />
                <Bar dataKey="critical" stackId="a" fill="#7C2D12" name="Critical" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Trends */}
        <div className="rounded-lg bg-white dark:bg-gray-800 p-6 shadow">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            {t('analytics.charts.monthlyTrends')}
          </h3>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="incidents"
                stackId="1"
                stroke="#EF4444"
                fill="#EF4444"
                name="Incidents"
              />
              <Area
                type="monotone"
                dataKey="resolved"
                stackId="2"
                stroke="#10B981"
                fill="#10B981"
                name="Resolved"
              />
              <Area
                type="monotone"
                dataKey="pending"
                stackId="3"
                stroke="#F59E0B"
                fill="#F59E0B"
                name="Pending"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Export Options */}
        <div className="rounded-lg bg-white dark:bg-gray-800 p-6 shadow">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            {t('analytics.export.title')}
          </h3>
          <div className="flex flex-wrap gap-4">
            <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
              <DocumentChartBarIcon className="h-4 w-4 mr-2" />
              {t('analytics.export.pdf')}
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
              <ChartBarIcon className="h-4 w-4 mr-2" />
              {t('analytics.export.excel')}
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
              <CalendarIcon className="h-4 w-4 mr-2" />
              {t('analytics.export.schedule')}
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}