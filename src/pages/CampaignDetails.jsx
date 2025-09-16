import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  ArrowLeft, 
  DollarSign, 
  ShoppingCart, 
  Users, 
  TrendingUp,
  Calendar,
  Package,
  Eye,
  Share2,
  Edit,
  MoreHorizontal,
  AlertCircle
} from 'lucide-react'
import AppShell from '../components/AppShell'
import { useData } from '../contexts/DataContext'
import { format } from 'date-fns'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

const CampaignDetails = () => {
  const { id } = useParams()
  const { getCampaignById, getOrdersByCampaign, getWaitlistByCampaign } = useData()
  const [activeTab, setActiveTab] = useState('overview')

  const campaign = getCampaignById(id)
  const orders = getOrdersByCampaign(id)
  const waitlist = getWaitlistByCampaign(id)

  if (!campaign) {
    return (
      <AppShell>
        <div className="p-6 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Campaign not found</h1>
          <Link to="/dashboard" className="text-primary-600 hover:text-primary-700 mt-4 inline-block">
            ← Back to Dashboard
          </Link>
        </div>
      </AppShell>
    )
  }

  const salesData = [
    { date: 'Jan 15', sales: 12, revenue: 1800 },
    { date: 'Jan 16', sales: 19, revenue: 2850 },
    { date: 'Jan 17', sales: 23, revenue: 3450 },
    { date: 'Jan 18', sales: 17, revenue: 2550 },
    { date: 'Jan 19', sales: 14, revenue: 2100 },
  ]

  const getStatusBadge = (status) => {
    const statusConfig = {
      live: 'bg-green-100 text-green-800',
      scheduled: 'bg-blue-100 text-blue-800',
      ended: 'bg-gray-100 text-gray-800',
      draft: 'bg-yellow-100 text-yellow-800'
    }
    
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusConfig[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  const tabs = [
    { id: 'overview', name: 'Overview' },
    { id: 'orders', name: 'Orders' },
    { id: 'waitlist', name: 'Waitlist' },
    { id: 'analytics', name: 'Analytics' }
  ]

  const renderTabContent = () => {
    switch(activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="dashboard-card">
                <div className="flex items-center justify-between mb-2">
                  <DollarSign className="w-8 h-8 text-primary-600" />
                  <span className="text-green-600 text-sm font-medium">+12%</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">${campaign.totalRevenue.toLocaleString()}</div>
                <div className="text-gray-600 text-sm">Total Revenue</div>
              </div>
              
              <div className="dashboard-card">
                <div className="flex items-center justify-between mb-2">
                  <ShoppingCart className="w-8 h-8 text-primary-600" />
                  <span className="text-green-600 text-sm font-medium">+8%</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">{campaign.ordersCount}</div>
                <div className="text-gray-600 text-sm">Total Orders</div>
              </div>
              
              <div className="dashboard-card">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp className="w-8 h-8 text-primary-600" />
                  <span className="text-green-600 text-sm font-medium">+2.1%</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">{campaign.conversionRate}%</div>
                <div className="text-gray-600 text-sm">Conversion Rate</div>
              </div>
              
              <div className="dashboard-card">
                <div className="flex items-center justify-between mb-2">
                  <Users className="w-8 h-8 text-primary-600" />
                  <span className="text-blue-600 text-sm font-medium">{waitlist.length}</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">
                  {campaign.products.reduce((sum, product) => sum + product.inventory - product.sold, 0)}
                </div>
                <div className="text-gray-600 text-sm">Items Remaining</div>
              </div>
            </div>

            {/* Products */}
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Products</h3>
              <div className="grid gap-4">
                {campaign.products.map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <img 
                        src={product.imageUrl || 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=100'} 
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div>
                        <div className="font-medium text-gray-900">{product.name}</div>
                        <div className="text-sm text-gray-600">${product.price}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-gray-900">{product.sold} sold</div>
                      <div className="text-sm text-gray-600">{product.inventory - product.sold} remaining</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 'orders':
        return (
          <div className="card">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Orders</h3>
            <div className="overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 font-medium text-gray-900">Order ID</th>
                    <th className="text-left py-3 font-medium text-gray-900">Customer</th>
                    <th className="text-left py-3 font-medium text-gray-900">Amount</th>
                    <th className="text-left py-3 font-medium text-gray-900">Status</th>
                    <th className="text-left py-3 font-medium text-gray-900">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b border-gray-100">
                      <td className="py-3 font-mono text-sm">#{order.id}</td>
                      <td className="py-3">{order.customerEmail}</td>
                      <td className="py-3 font-medium">${order.totalPrice}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          order.status === 'paid' ? 'bg-green-100 text-green-800' : 
                          order.status === 'shipped' ? 'bg-blue-100 text-blue-800' : 
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 text-gray-600">
                        {format(order.createdAt, 'MMM dd, yyyy')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )

      case 'waitlist':
        return (
          <div className="card">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Waitlist Entries</h3>
            <div className="overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 font-medium text-gray-900">Email</th>
                    <th className="text-left py-3 font-medium text-gray-900">Tier</th>
                    <th className="text-left py-3 font-medium text-gray-900">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {waitlist.map((entry) => (
                    <tr key={entry.id} className="border-b border-gray-100">
                      <td className="py-3">{entry.email}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          entry.tier === 'vip' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {entry.tier}
                        </span>
                      </td>
                      <td className="py-3 text-gray-600">
                        {format(entry.createdAt, 'MMM dd, yyyy')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )

      case 'analytics':
        return (
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Sales Over Time</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Daily Sales</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="sales" fill="#8b5cf6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <AppShell>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Link 
              to="/dashboard" 
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{campaign.name}</h1>
              <div className="flex items-center space-x-4 mt-2">
                {getStatusBadge(campaign.status)}
                <span className="text-gray-600">
                  {format(campaign.startDate, 'MMM dd')} - {format(campaign.endDate, 'MMM dd, yyyy')}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="btn-secondary inline-flex items-center">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </button>
            <button className="btn-secondary inline-flex items-center">
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Status Alert */}
        {campaign.status === 'live' && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <div className="flex items-start">
              <div className="w-3 h-3 bg-green-500 rounded-full mt-2 mr-3 animate-pulse"></div>
              <div>
                <h4 className="font-medium text-green-900">Campaign is Live</h4>
                <p className="text-sm text-green-700">
                  Your campaign is currently active and accepting orders.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {renderTabContent()}
      </div>
    </AppShell>
  )
}

export default CampaignDetails