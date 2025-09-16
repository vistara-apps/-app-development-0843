import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Plus, 
  TrendingUp, 
  DollarSign, 
  ShoppingCart, 
  Users,
  Calendar,
  MoreHorizontal,
  Eye,
  Edit,
  BarChart3
} from 'lucide-react'
import { useData } from '../contexts/DataContext'
import AppShell from '../components/AppShell'
import { format } from 'date-fns'

const Dashboard = () => {
  const { campaigns, orders } = useData()

  const totalRevenue = campaigns.reduce((sum, campaign) => sum + campaign.totalRevenue, 0)
  const totalOrders = campaigns.reduce((sum, campaign) => sum + campaign.ordersCount, 0)
  const activeCampaigns = campaigns.filter(campaign => campaign.status === 'live').length
  const avgConversion = campaigns.length > 0 
    ? campaigns.reduce((sum, campaign) => sum + campaign.conversionRate, 0) / campaigns.length 
    : 0

  const stats = [
    {
      title: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      change: '+12.5%',
      icon: <DollarSign className="w-6 h-6" />
    },
    {
      title: 'Total Orders',
      value: totalOrders.toString(),
      change: '+8.2%',
      icon: <ShoppingCart className="w-6 h-6" />
    },
    {
      title: 'Active Campaigns',
      value: activeCampaigns.toString(),
      change: '+2',
      icon: <BarChart3 className="w-6 h-6" />
    },
    {
      title: 'Avg. Conversion',
      value: `${avgConversion.toFixed(1)}%`,
      change: '+1.4%',
      icon: <TrendingUp className="w-6 h-6" />
    }
  ]

  const getStatusBadge = (status) => {
    const statusConfig = {
      live: 'bg-green-100 text-green-800',
      scheduled: 'bg-blue-100 text-blue-800',
      ended: 'bg-gray-100 text-gray-800',
      draft: 'bg-yellow-100 text-yellow-800'
    }
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusConfig[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  return (
    <AppShell>
      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
            <p className="text-gray-600">Manage your campaigns and track performance</p>
          </div>
          <Link 
            to="/campaigns/new"
            className="btn-primary mt-4 sm:mt-0 inline-flex items-center"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Campaign
          </Link>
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
                <span className="text-green-600 text-sm font-medium">{stat.change}</span>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-gray-600 text-sm">{stat.title}</div>
            </div>
          ))}
        </div>

        {/* Recent Campaigns */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Campaigns</h2>
            <Link to="/analytics" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View all →
            </Link>
          </div>
          
          <div className="overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-0 font-medium text-gray-900">Campaign</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Revenue</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Orders</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">End Date</th>
                  <th className="text-right py-3 px-0 font-medium text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((campaign) => (
                  <tr key={campaign.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-0">
                      <div>
                        <div className="font-medium text-gray-900">{campaign.name}</div>
                        <div className="text-sm text-gray-600 truncate max-w-xs">
                          {campaign.description}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      {getStatusBadge(campaign.status)}
                    </td>
                    <td className="py-4 px-4 font-medium text-gray-900">
                      ${campaign.totalRevenue.toLocaleString()}
                    </td>
                    <td className="py-4 px-4 text-gray-900">
                      {campaign.ordersCount}
                    </td>
                    <td className="py-4 px-4 text-gray-600">
                      {format(campaign.endDate, 'MMM dd, yyyy')}
                    </td>
                    <td className="py-4 px-0">
                      <div className="flex items-center justify-end space-x-2">
                        <Link 
                          to={`/campaigns/${campaign.id}`}
                          className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  )
}

export default Dashboard