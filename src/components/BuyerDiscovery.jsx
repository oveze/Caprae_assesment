import React, { useState } from 'react';
import { DollarSign, MapPin, Calendar, Award, Check, Filter, X, Users } from 'lucide-react';

const BuyerDiscovery = () => {
  const [showBuyerProfile, setShowBuyerProfile] = useState(null);
  const [filters, setFilters] = useState({
    investmentRange: '',
    industry: '',
    timeline: '',
    location: ''
  });

  const buyers = [
    {
      id: 1,
      name: 'Sarah Chen',
      title: 'Managing Partner',
      company: 'TechGrow Ventures',
      avatar: '👩‍💼',
      verified: true,
      matchScore: 94,
      investmentRange: '$5M - $50M',
      location: 'San Francisco, CA',
      experience: '12 acquisitions',
      industries: ['SaaS', 'FinTech', 'AI/ML', 'E-commerce'],
      timeline: '60-90 days',
      fundingSource: 'Corporate VC',
      teamSize: '8-person deal team',
      acquisitionFocus: 'Growth-stage technology companies with strong recurring revenue and proven market fit',
      previousDeals: [
        { company: 'CloudSync', amount: '$15M', year: '2023', outcome: 'Successful exit' },
        { company: 'DataFlow', amount: '$28M', year: '2022', outcome: 'Still growing' },
        { company: 'SecureAPI', amount: '$42M', year: '2021', outcome: 'IPO pending' }
      ],
      preferences: {
        revenueMin: 2000000,
        revenueMax: 50000000,
        profitability: 'profitable',
        geography: 'North America',
        teamSize: '10-100'
      },
      credentials: {
        education: 'Stanford MBA, MIT Computer Science',
        certifications: ['CFA', 'Series 7'],
        boardPositions: 3,
        publications: 12
      },
      contact: {
        email: 'sarah@techgrow.vc',
        phone: '+1 (555) 123-4567',
        linkedin: '/in/sarahchen-vc'
      },
      dealApproach: 'Hands-on strategic partner with operational expertise',
      postAcquisitionPlans: 'Accelerate growth through our network and resources'
    },
    {
      id: 2,
      name: 'Marcus Rodriguez',
      title: 'Investment Director',
      company: 'Heritage Capital',
      avatar: '👨‍💼',
      verified: true,
      matchScore: 87,
      investmentRange: '$10M - $100M',
      location: 'New York, NY',
      experience: '25+ acquisitions',
      industries: ['Manufacturing', 'Industrial', 'Healthcare', 'Energy'],
      timeline: '90-120 days',
      fundingSource: 'Private Equity Fund III ($500M AUM)',
      teamSize: '12-person investment team',
      acquisitionFocus: 'Established businesses with EBITDA $2M+, platform building opportunities',
      previousDeals: [
        { company: 'MedDevice Corp', amount: '$45M', year: '2023', outcome: 'Revenue doubled' },
        { company: 'Industrial Solutions', amount: '$67M', year: '2022', outcome: '3x EBITDA growth' },
        { company: 'Energy Systems Inc', amount: '$89M', year: '2021', outcome: 'Market leader' }
      ],
      preferences: {
        revenueMin: 10000000,
        revenueMax: 200000000,
        profitability: 'highly profitable',
        geography: 'Global',
        teamSize: '50-500'
      },
      credentials: {
        education: 'Wharton MBA, Cornell Engineering',
        certifications: ['CPA', 'CFA'],
        boardPositions: 7,
        publications: 8
      },
      contact: {
        email: 'marcus@heritage.pe',
        phone: '+1 (555) 987-6543',
        linkedin: '/in/marcusrodriguez-pe'
      },
      dealApproach: 'Buy-and-build strategy with operational excellence focus',
      postAcquisitionPlans: 'Professionalize operations and expand market reach'
    },
    {
      id: 3,
      name: 'Jennifer Kim',
      title: 'Individual Investor',
      company: 'Kim Ventures',
      avatar: '👩‍💼',
      verified: true,
      matchScore: 78,
      investmentRange: '$500K - $5M',
      location: 'Austin, TX',
      experience: '5 acquisitions',
      industries: ['E-commerce', 'Digital Marketing', 'Consumer', 'Local Services'],
      timeline: '30-45 days',
      fundingSource: 'Personal wealth + Angel network',
      teamSize: 'Solo investor with advisor network',
      acquisitionFocus: 'Profitable online businesses with hands-on operational involvement',
      previousDeals: [
        { company: 'EcoGoods', amount: '$1.2M', year: '2023', outcome: '40% growth' },
        { company: 'LocalEats', amount: '$2.8M', year: '2022', outcome: 'Expanded 3 cities' },
        { company: 'FitnessPro', amount: '$850K', year: '2021', outcome: 'Sold for 2.5x' }
      ],
      preferences: {
        revenueMin: 500000,
        revenueMax: 10000000,
        profitability: 'break-even or better',
        geography: 'US only',
        teamSize: '5-25'
      },
      credentials: {
        education: 'UT Austin MBA, Former Google Product Manager',
        certifications: ['Google Analytics', 'Facebook Marketing'],
        boardPositions: 2,
        publications: 15
      },
      contact: {
        email: 'jen@kimventures.com',
        phone: '+1 (555) 456-7890',
        linkedin: '/in/jenniferkim-investor'
      },
      dealApproach: 'Operational partner with digital marketing expertise',
      postAcquisitionPlans: 'Optimize digital presence and scale operations'
    }
  ];

  const BuyerCard = ({ buyer }) => (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-2xl">
            {buyer.avatar}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-lg font-bold text-gray-900">{buyer.name}</h3>
              {buyer.verified && (
                <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}
            </div>
            <p className="text-sm text-gray-600">{buyer.title}</p>
            <p className="text-sm font-semibold text-blue-600">{buyer.company}</p>
          </div>
        </div>
        <div className="flex flex-col items-end space-y-2">
          <div className="flex items-center space-x-2">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">{buyer.matchScore}</span>
            </div>
            <span className="text-xs text-gray-500">Match</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <DollarSign className="w-4 h-4 text-green-600" />
            <span>{buyer.investmentRange}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4 text-red-500" />
            <span>{buyer.location}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4 text-blue-500" />
            <span>{buyer.timeline}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Award className="w-4 h-4 text-purple-500" />
            <span>{buyer.experience}</span>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Industries</h4>
          <div className="flex flex-wrap gap-2">
            {buyer.industries.map(industry => (
              <span key={industry} className="px-2 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium">
                {industry}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Acquisition Focus</h4>
          <p className="text-sm text-gray-600 line-clamp-2">{buyer.acquisitionFocus}</p>
        </div>

        <div className="flex space-x-2 pt-4">
          <button 
            onClick={() => setShowBuyerProfile(buyer)}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            View Full Profile
          </button>
          <button className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
            Save for Later
          </button>
        </div>
      </div>
    </div>
  );

  const BuyerProfileModal = ({ buyer, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Buyer Profile</h2>
            <button 
              onClick={onClose}
              className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <X className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-8">
          {/* Header Section */}
          <div className="flex items-start space-x-6">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-4xl">
              {buyer.avatar}
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">{buyer.name}</h1>
                {buyer.verified && (
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
                <div className="flex items-center space-x-2">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">{buyer.matchScore}</span>
                  </div>
                  <span className="text-sm text-gray-500">Match Score</span>
                </div>
              </div>
              <p className="text-lg text-gray-700 mb-1">{buyer.title}</p>
              <p className="text-lg font-semibold text-blue-600 mb-4">{buyer.company}</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">{buyer.investmentRange}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-red-500" />
                  <span className="text-gray-700">{buyer.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-blue-500" />
                  <span className="text-gray-700">{buyer.timeline}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-purple-500" />
                  <span className="text-gray-700">{buyer.teamSize}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Industries */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Target Industries</h3>
            <div className="flex flex-wrap gap-3">
              {buyer.industries.map(industry => (
                <span key={industry} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full font-medium">
                  {industry}
                </span>
              ))}
            </div>
          </div>

          {/* Acquisition Focus */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Acquisition Focus</h3>
            <p className="text-gray-700 leading-relaxed">{buyer.acquisitionFocus}</p>
          </div>

          {/* Previous Deals */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Acquisitions</h3>
            <div className="space-y-4">
              {buyer.previousDeals.map((deal, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-gray-900">{deal.company}</h4>
                      <p className="text-sm text-gray-600">{deal.year}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">{deal.amount}</p>
                      <p className="text-sm text-gray-600">{deal.outcome}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact and Actions */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <button className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold">
                Request Introduction
              </button>
              <button className="flex-1 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-semibold">
                Send Direct Message
              </button>
              <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-semibold">
                Save Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Discover Qualified Buyers</h1>
        <p className="text-gray-600">Find the perfect buyers for your business based on AI-powered matching</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Filter className="w-5 h-5 text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-900">Filter Buyers</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <select className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
            <option>Investment Range</option>
            <option>Under $1M</option>
            <option>$1M - $10M</option>
            <option>$10M - $100M</option>
            <option>$100M+</option>
          </select>
          <select className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
            <option>Industry</option>
            <option>Technology</option>
            <option>Healthcare</option>
            <option>Manufacturing</option>
            <option>Other</option>
          </select>
          <select className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
            <option>Timeline</option>
            <option>30-60 days</option>
            <option>60-90 days</option>
            <option>90+ days</option>
          </select>
          <select className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
            <option>Location</option>
            <option>United States</option>
            <option>North America</option>
            <option>Global</option>
          </select>
        </div>
      </div>

      {/* Buyer Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {buyers.map(buyer => (
          <BuyerCard key={buyer.id} buyer={buyer} />
        ))}
      </div>

      {/* Buyer Profile Modal */}
      {showBuyerProfile && (
        <BuyerProfileModal 
          buyer={showBuyerProfile} 
          onClose={() => setShowBuyerProfile(null)} 
        />
      )}
    </div>
  );
};

export default BuyerDiscovery;