import React, { useState } from 'react';
import { 
  Brain, TrendingUp, Shield, Target, MessageCircle, 
  FileText, X
} from 'lucide-react';

const AIFeatures = () => {
  const [chatMessages, setChatMessages] = useState([
    {
      type: 'ai',
      message: "Hi! I'm your AI deal assistant. I can help you analyze buyers, prepare for negotiations, and optimize your deal process. What would you like to explore?"
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const aiCapabilities = [
    {
      icon: Brain,
      title: 'Smart Buyer Matching',
      description: 'AI analyzes your business profile and matches you with the most compatible buyers based on 50+ factors.',
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: TrendingUp,
      title: 'Valuation Analysis',
      description: 'Get AI-powered valuation estimates based on comparable deals and market conditions.',
      color: 'from-green-500 to-teal-600'
    },
    {
      icon: Shield,
      title: 'Risk Assessment',
      description: 'Identify potential deal risks and get recommendations to mitigate them.',
      color: 'from-red-500 to-orange-600'
    },
    {
      icon: Target,
      title: 'Negotiation Insights',
      description: 'Receive strategic advice on negotiation tactics and deal structure optimization.',
      color: 'from-purple-500 to-pink-600'
    }
  ];

  const sendMessage = () => {
    if (!inputMessage.trim()) return;
    
    setChatMessages(prev => [...prev, { type: 'user', message: inputMessage }]);
    
    // Simulate AI response
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        type: 'ai', 
        message: "That's a great question! Based on your business profile, I can provide detailed insights. Would you like me to analyze your current buyer matches or help you prepare for negotiations?"
      }]);
    }, 1000);
    
    setInputMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">AI-Powered Deal Intelligence</h1>
        <p className="text-gray-600">Leverage artificial intelligence to optimize your M&A process</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* AI Capabilities */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">AI Capabilities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {aiCapabilities.map((capability, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-xl hover:shadow-md transition-all">
                  <div className={`w-12 h-12 bg-gradient-to-r ${capability.color} rounded-xl flex items-center justify-center mb-4`}>
                    <capability.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{capability.title}</h3>
                  <p className="text-sm text-gray-600">{capability.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sample AI Insights */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Sample AI Insights</h2>
            <div className="space-y-4">
              <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500">
                <h4 className="font-semibold text-blue-900 mb-2">Buyer Match Analysis</h4>
                <p className="text-blue-800 text-sm">
                  "Sarah Chen from TechGrow Ventures shows 94% compatibility with your SaaS business. 
                  Her previous investments in similar companies and focus on recurring revenue models 
                  make her an ideal candidate."
                </p>
              </div>
              <div className="bg-green-50 rounded-xl p-4 border-l-4 border-green-500">
                <h4 className="font-semibold text-green-900 mb-2">Valuation Insight</h4>
                <p className="text-green-800 text-sm">
                  "Based on comparable transactions, your business could be valued at 4.2-5.8x revenue. 
                  Recent market conditions favor SaaS companies with your growth profile."
                </p>
              </div>
              <div className="bg-orange-50 rounded-xl p-4 border-l-4 border-orange-500">
                <h4 className="font-semibold text-orange-900 mb-2">Negotiation Strategy</h4>
                <p className="text-orange-800 text-sm">
                  "Consider highlighting your customer retention rate (94%) and recurring revenue growth. 
                  These metrics align with buyer's stated preferences."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* AI Chat Interface */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col h-[600px]">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">AI Deal Assistant</h2>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto space-y-4 mb-4">
            {chatMessages.map((msg, index) => (
              <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg ${
                  msg.type === 'user' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  <p className="text-sm">{msg.message}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ask me anything about your deal..."
            />
            <button
              onClick={sendMessage}
              className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* AI-Generated Reports */}
      <div className="mt-8 bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">AI-Generated Reports</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all cursor-pointer">
            <div className="flex items-center justify-between mb-3">
              <FileText className="w-8 h-8 text-blue-600" />
              <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">New</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Market Analysis Report</h3>
            <p className="text-sm text-gray-600 mb-3">
              Comprehensive analysis of your market position and competitive landscape.
            </p>
            <button className="w-full px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium">
              Generate Report
            </button>
          </div>

          <div className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all cursor-pointer">
            <div className="flex items-center justify-between mb-3">
              <TrendingUp className="w-8 h-8 text-green-600" />
              <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">Ready</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Valuation Summary</h3>
            <p className="text-sm text-gray-600 mb-3">
              AI-powered valuation analysis with comparable transaction data.
            </p>
            <button className="w-full px-3 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium">
              View Report
            </button>
          </div>

          <div className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all cursor-pointer">
            <div className="flex items-center justify-between mb-3">
              <Shield className="w-8 h-8 text-red-600" />
              <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">Updated</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Risk Assessment</h3>
            <p className="text-sm text-gray-600 mb-3">
              Identify and mitigate potential risks in your transaction.
            </p>
            <button className="w-full px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium">
              Update Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIFeatures;