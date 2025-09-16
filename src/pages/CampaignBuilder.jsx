import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Calendar, 
  DollarSign, 
  Package, 
  Users, 
  Zap,
  ImagePlus,
  Save,
  Eye
} from 'lucide-react'
import AppShell from '../components/AppShell'
import { useData } from '../contexts/DataContext'

const CampaignBuilder = () => {
  const navigate = useNavigate()
  const { addCampaign } = useData()
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    startDate: '',
    endDate: '',
    status: 'draft',
    products: [{
      name: '',
      description: '',
      price: '',
      inventory: '',
      imageUrl: ''
    }]
  })

  const [currentStep, setCurrentStep] = useState(1)
  const [pricingStrategy, setPricingStrategy] = useState('fixed')

  const steps = [
    { number: 1, title: 'Campaign Details', icon: Package },
    { number: 2, title: 'Products', icon: DollarSign },
    { number: 3, title: 'Pricing Strategy', icon: Zap },
    { number: 4, title: 'Launch Settings', icon: Calendar }
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleProductChange = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      products: prev.products.map((product, i) => 
        i === index ? { ...product, [field]: value } : product
      )
    }))
  }

  const addProduct = () => {
    setFormData(prev => ({
      ...prev,
      products: [...prev.products, {
        name: '',
        description: '',
        price: '',
        inventory: '',
        imageUrl: ''
      }]
    }))
  }

  const removeProduct = (index) => {
    setFormData(prev => ({
      ...prev,
      products: prev.products.filter((_, i) => i !== index)
    }))
  }

  const handleSubmit = (status = 'draft') => {
    const campaignData = {
      ...formData,
      status,
      startDate: new Date(formData.startDate),
      endDate: new Date(formData.endDate),
      products: formData.products.map(product => ({
        ...product,
        price: parseFloat(product.price),
        inventory: parseInt(product.inventory),
        reservedInventory: 0,
        sold: 0
      }))
    }
    
    const newCampaign = addCampaign(campaignData)
    navigate(`/campaigns/${newCampaign.id}`)
  }

  const renderStepContent = () => {
    switch(currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Campaign Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="e.g., Limited Edition Summer Collection"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Describe your campaign and what makes it special..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date
                </label>
                <input
                  type="datetime-local"
                  value={formData.startDate}
                  onChange={(e) => handleInputChange('startDate', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date
                </label>
                <input
                  type="datetime-local"
                  value={formData.endDate}
                  onChange={(e) => handleInputChange('endDate', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            {formData.products.map((product, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Product {index + 1}
                  </h3>
                  {formData.products.length > 1 && (
                    <button
                      onClick={() => removeProduct(index)}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  )}
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Product Name
                    </label>
                    <input
                      type="text"
                      value={product.name}
                      onChange={(e) => handleProductChange(index, 'name', e.target.value)}
                      placeholder="e.g., Premium Hoodie - Black"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price ($)
                    </label>
                    <input
                      type="number"
                      value={product.price}
                      onChange={(e) => handleProductChange(index, 'price', e.target.value)}
                      placeholder="150"
                      min="0"
                      step="0.01"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>
                </div>
                
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={product.description}
                    onChange={(e) => handleProductChange(index, 'description', e.target.value)}
                    placeholder="Product description..."
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Inventory Quantity
                    </label>
                    <input
                      type="number"
                      value={product.inventory}
                      onChange={(e) => handleProductChange(index, 'inventory', e.target.value)}
                      placeholder="100"
                      min="1"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Image URL
                    </label>
                    <input
                      type="url"
                      value={product.imageUrl}
                      onChange={(e) => handleProductChange(index, 'imageUrl', e.target.value)}
                      placeholder="https://example.com/image.jpg"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>
                </div>
              </div>
            ))}
            
            <button
              onClick={addProduct}
              className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-primary-300 hover:text-primary-600 transition-colors flex items-center justify-center"
            >
              <ImagePlus className="w-5 h-5 mr-2" />
              Add Another Product
            </button>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Pricing Strategy</h3>
              <div className="grid gap-4">
                <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="pricing"
                    value="fixed"
                    checked={pricingStrategy === 'fixed'}
                    onChange={(e) => setPricingStrategy(e.target.value)}
                    className="mr-4"
                  />
                  <div>
                    <div className="font-medium text-gray-900">Fixed Pricing</div>
                    <div className="text-sm text-gray-600">Set a fixed price for the entire campaign</div>
                  </div>
                </label>
                
                <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="pricing"
                    value="dynamic"
                    checked={pricingStrategy === 'dynamic'}
                    onChange={(e) => setPricingStrategy(e.target.value)}
                    className="mr-4"
                  />
                  <div>
                    <div className="font-medium text-gray-900">Dynamic Pricing</div>
                    <div className="text-sm text-gray-600">Price increases as inventory decreases</div>
                  </div>
                </label>
                
                <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="pricing"
                    value="tiered"
                    checked={pricingStrategy === 'tiered'}
                    onChange={(e) => setPricingStrategy(e.target.value)}
                    className="mr-4"
                  />
                  <div>
                    <div className="font-medium text-gray-900">Tiered Pricing</div>
                    <div className="text-sm text-gray-600">Different prices for different customer tiers</div>
                  </div>
                </label>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start">
                <Zap className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-blue-900">AI Recommendation</h4>
                  <p className="text-sm text-blue-700 mt-1">
                    Based on similar campaigns, we recommend dynamic pricing to maximize revenue. 
                    This could increase your total revenue by 15-25%.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Launch Settings</h3>
              
              <div className="space-y-4">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-3" />
                  <div>
                    <div className="font-medium text-gray-900">Enable Waitlist</div>
                    <div className="text-sm text-gray-600">Allow customers to join a waitlist before launch</div>
                  </div>
                </label>
                
                <label className="flex items-center">
                  <input type="checkbox" className="mr-3" />
                  <div>
                    <div className="font-medium text-gray-900">VIP Early Access</div>
                    <div className="text-sm text-gray-600">Give early access to VIP customers</div>
                  </div>
                </label>
                
                <label className="flex items-center">
                  <input type="checkbox" className="mr-3" />
                  <div>
                    <div className="font-medium text-gray-900">Affiliate Program</div>
                    <div className="text-sm text-gray-600">Enable influencer affiliate tracking</div>
                  </div>
                </label>
                
                <label className="flex items-center">
                  <input type="checkbox" className="mr-3" defaultChecked />
                  <div>
                    <div className="font-medium text-gray-900">Email Notifications</div>
                    <div className="text-sm text-gray-600">Send automated emails for order updates</div>
                  </div>
                </label>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start">
                <Package className="w-5 h-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-green-900">Ready to Launch</h4>
                  <p className="text-sm text-green-700 mt-1">
                    Your campaign is configured and ready to go live. You can always make changes later.
                  </p>
                </div>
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Campaign</h1>
          <p className="text-gray-600">Set up your limited edition drop campaign</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Steps Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-4">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className={`flex items-center p-4 rounded-lg cursor-pointer transition-colors ${
                    currentStep === step.number
                      ? 'bg-primary-50 border-2 border-primary-200'
                      : currentStep > step.number
                      ? 'bg-green-50 border-2 border-green-200'
                      : 'bg-white border-2 border-gray-200 hover:bg-gray-50'
                  }`}
                  onClick={() => setCurrentStep(step.number)}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                    currentStep === step.number
                      ? 'bg-primary-600 text-white'
                      : currentStep > step.number
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    <step.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className={`font-medium ${
                      currentStep >= step.number ? 'text-gray-900' : 'text-gray-600'
                    }`}>
                      {step.title}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Main Form */}
          <div className="lg:col-span-3">
            <div className="card">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  {steps[currentStep - 1].title}
                </h2>
              </div>

              {renderStepContent()}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                  disabled={currentStep === 1}
                  className="px-6 py-3 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => handleSubmit('draft')}
                    className="btn-secondary inline-flex items-center"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save Draft
                  </button>
                  
                  {currentStep < 4 ? (
                    <button
                      onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
                      className="btn-primary"
                    >
                      Next
                    </button>
                  ) : (
                    <button
                      onClick={() => handleSubmit('scheduled')}
                      className="btn-primary inline-flex items-center"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Launch Campaign
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}

export default CampaignBuilder