import React, { createContext, useContext, useState } from 'react'

const DataContext = createContext()

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

export const DataProvider = ({ children }) => {
  const [campaigns, setCampaigns] = useState([
    {
      id: '1',
      name: 'Limited Edition Hoodie Drop',
      description: 'Premium streetwear collection with only 100 pieces available',
      status: 'live',
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-02-15'),
      totalRevenue: 15000,
      ordersCount: 85,
      conversionRate: 12.5,
      products: [
        {
          id: '1',
          name: 'Premium Hoodie - Black',
          price: 150,
          inventory: 50,
          reservedInventory: 35,
          sold: 35,
          imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400'
        }
      ]
    },
    {
      id: '2',
      name: 'Sneaker Pre-Order Campaign',
      description: 'Exclusive sneaker design - pre-order now for early access',
      status: 'scheduled',
      startDate: new Date('2024-02-01'),
      endDate: new Date('2024-03-01'),
      totalRevenue: 0,
      ordersCount: 0,
      conversionRate: 0,
      products: [
        {
          id: '2',
          name: 'Limited Sneakers - White',
          price: 200,
          inventory: 200,
          reservedInventory: 0,
          sold: 0,
          imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400'
        }
      ]
    }
  ])

  const [orders, setOrders] = useState([
    {
      id: '1',
      campaignId: '1',
      productId: '1',
      customerEmail: 'customer1@example.com',
      quantity: 2,
      totalPrice: 300,
      status: 'paid',
      createdAt: new Date('2024-01-16')
    },
    {
      id: '2',
      campaignId: '1',
      productId: '1',
      customerEmail: 'customer2@example.com',
      quantity: 1,
      totalPrice: 150,
      status: 'shipped',
      createdAt: new Date('2024-01-17')
    }
  ])

  const [waitlistEntries, setWaitlistEntries] = useState([
    {
      id: '1',
      campaignId: '2',
      email: 'waitlist1@example.com',
      tier: 'vip',
      createdAt: new Date('2024-01-10')
    },
    {
      id: '2',
      campaignId: '2',
      email: 'waitlist2@example.com',
      tier: 'general',
      createdAt: new Date('2024-01-12')
    }
  ])

  const addCampaign = (campaign) => {
    const newCampaign = {
      ...campaign,
      id: Date.now().toString(),
      totalRevenue: 0,
      ordersCount: 0,
      conversionRate: 0
    }
    setCampaigns(prev => [...prev, newCampaign])
    return newCampaign
  }

  const updateCampaign = (id, updates) => {
    setCampaigns(prev => prev.map(campaign => 
      campaign.id === id ? { ...campaign, ...updates } : campaign
    ))
  }

  const getCampaignById = (id) => {
    return campaigns.find(campaign => campaign.id === id)
  }

  const getOrdersByCampaign = (campaignId) => {
    return orders.filter(order => order.campaignId === campaignId)
  }

  const getWaitlistByCampaign = (campaignId) => {
    return waitlistEntries.filter(entry => entry.campaignId === campaignId)
  }

  return (
    <DataContext.Provider value={{
      campaigns,
      orders,
      waitlistEntries,
      addCampaign,
      updateCampaign,
      getCampaignById,
      getOrdersByCampaign,
      getWaitlistByCampaign
    }}>
      {children}
    </DataContext.Provider>
  )
}