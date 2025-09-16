import React, { useState } from 'react'
import { 
  TrendingUp, 
  DollarSign, 
  ShoppingCart, 
  Users, 
  Calendar,
  Download,
  Filter
} from 'lucide-react'
import AppShell from '../components/AppShell'
import { useData } from '../contexts/DataContext'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'

const Analytics = () => {
  const { campaigns } = useData()
  const [dateRange, setDateRange] = useState('30d')

  const totalRevenue = campaigns.reduce((sum, campaign) => sum + campaign.totalRevenue, 0)
  const totalOrders = campaigns.reduce((sum, campaign) => sum + campaign.ordersCount, 0)
  const activeCampaigns = campaigns.filter(campaign => campaign.status === 'live').length

  const revenueData = [
    { month: 'Oct', revenue: 8500, orders: 42 },
    { month: 'Nov', revenue: 12000, orders: 65 },
    { month: 'Dec', revenue: 18500, orders: 89 },
    { month: 'Jan', revenue: 15000, orders: 78 },
  ]

  const campaignPerformance = campaigns.map(campaign => ({
    name: campaign.name.slice(0, 20) + '...',
    revenue: campaign.totalRevenue,
    orders: campaign.ordersCount,
    conversion: campaign.conversionRate
  }))

  const statusDistribution = [
    { name: 'Live', value: campaigns.filter(c => c.status === 'live').length, color: '#10b981' },
    { name: 'Scheduled', value: campaigns.filter(c => c.status === 'scheduled').length, color: '#3b82f6' },
    { name: 'Ended', value: campaigns.filter(c => c.status === 'ended').length, color: '#6b7280' },
    { name: 'Draft', value: campaigns.filter(c => c.status === 'draft').length, color: '#f59e0b' },
  ]

  const stats = [
    {
      title: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      change: '+23.1%',
      changeType: 'positive',
      icon: <DollarSign className="w-6 h-6" />
    },
    {
      title: 'Total Orders',
      value: totalOrders.toString(),
      change: '+12.5%',
      changeType: 'positive',
      icon: <ShoppingCart className="w-6 h-6" />
    },
    {
      title: 'Active Campaigns',
      value: activeCampaigns.toString(),
      change: '+2',
      changeType: 'positive',
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      title: 'Avg. Order Value',
      value: `$${totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0}`,
      change: '+8.2%',
      changeType: 'positive',
      icon: <Users className="w-6 h-6" />
    }
  ]

  return (
    <AppShell>
      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics</h1>
            <p className="text-gray-600">Track your campaign performance and growth</p>
          </div>
          
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <select 
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
            
            <button className="btn-secondary inline-flex items-center">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </button>
            
            <button className="btn-primary inline-flex items-center">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="dashboard-card">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-primary-100 rounded-lg">
                  <div className="text-primary-600">
                    {stat.icon}
                  </div>
                </div>
                <span className={`text-sm font-medium ${
                  stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-gray-600 text-sm">{stat.title}</div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Chart */}
          <div className="card">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Revenue Over Time</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value, name) => [
                    name === 'revenue' ? `$${value.toLocaleString()}` : value,
                    name === 'revenue' ? 'Revenue' : 'Orders'
                  ]} />
                  <Line type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Campaign Status Distribution */}
          <div className="card">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Campaign Status</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                  >
                    {statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-4 mt-4">
              {statusDistribution.map((entry, index) => (
                <div key={index} className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: entry.color }}
                  ></div>
                  <span className="text-sm text-gray-600">{entry.name}: {entry.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Campaign Performance Table */}
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Campaign Performance</h3>
          <div className="overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 font-medium text-gray-900">Campaign</th>
                  <th className="text-left py-3 font-medium text-gray-900">Revenue</th>
                  <th className="text-left py-3 font-medium text-gray-900">Orders</th>
                  <th className="text-left py-3 font-medium text-gray-900">Conversion</th>
                  <th className="text-left py-3 font-medium text-gray-900">Performance</th>
                </tr>
              </thead>
              <tbody>
                {campaignPerformance.map((campaign, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-3">
                      <div className="font-medium text-gray-900">{campaign.name}</div>
                    </td>
                    <td className="py-3 font-medium text-gray-900">
                      ${campaign.revenue.toLocaleString()}
                    </td>
                    <td className="py-3 text-gray-900">{campaign.orders}</td>
                    <td className="py-3 text-gray-900">{campaign.conversion}%</td>
                    <td className="py-3">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary-600 h-2 rounded-full"
                          style={{ width: `${Math.min(campaign.conversion * 5, 100)}%` }}
                        ></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Insights Section */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="card">
            <div className="flex items-center mb-3">
              <TrendingUp className="w-5 h-5 text-green-600 mr-2" />
              <h4 className="font-medium text-gray-900">Top Performer</h4>
            </div>
            <p className="text-sm text-gray-600 mb-2">Limited Edition Hoodie Drop</p>
            <p className="text-2xl font-bold text-gray-900">$15,000</p>
            <p className="text-sm text-green-600">+12% vs last month</p>
          </div>
          
          <div className="card">
            <div className="flex items-center mb-3">
              <Users className="w-5 h-5 text-blue-600 mr-2" />
              <h4 className="font-medium text-gray-900">Best Conversion</h4>
            </div>
            <p className="text-sm text-gray-600 mb-2">Limited Edition Hoodie Drop</p>
            <p className="text-2xl font-bold text-gray-900">12.5%</p>
            <p className="text-sm text-blue-600">Above average</p>
          </div>
          
          <div className="card">
            <div className="flex items-center mb-3">
              <Calendar className="w-5 h-5 text-purple-600 mr-2" />
              <h4 className="font-medium text-gray-900">Upcoming</h4>
            </div>
            <p className="text-sm text-gray-600 mb-2">Sneaker Pre-Order Campaign</p>
            <p className="text-2xl font-bold text-gray-900">Feb 1</p>
            <p className="text-sm text-purple-600">15 waitlist entries</p>
          </div>
        </div>
      </div>
    </AppShell>
  )
}

export default Analytics