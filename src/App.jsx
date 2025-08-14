import React, { useState } from 'react';
import { 
  Brain, MessageCircle, X, BarChart3, TrendingUp, Users, 
  DollarSign, FileText, Paperclip, Send
} from 'lucide-react';
import Navigation from './components/Navigation';
import SellerOnboarding from './components/SellerOnboarding';
import BuyerOnboarding from './components/BuyerOnboarding';
import BuyerDiscovery from './components/BuyerDiscovery';
import DealProcess from './components/DealProcess';
import AIFeatures from './components/AIFeatures';
import RoleOnboardingRouter from './components/RoleOnboardingRouter';
import Signup from './components/Signup';
const App = () => {
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [showAIChat, setShowAIChat] = useState(false);
  const [needsOnboarding, setNeedsOnboarding] = useState(true);
  const [selectedRole, setSelectedRole] = useState(null);

  // ---- Dashboard ----
  const Dashboard = () => (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your deals.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Active Deals', value: '8', icon: BarChart3, color: 'blue' },
          { label: 'Total Value', value: '$245M', icon: DollarSign, color: 'green' },
          { label: 'Matched Buyers', value: '24', icon: Users, color: 'purple' },
          { label: 'Success Rate', value: '94%', icon: TrendingUp, color: 'orange' }
        ].map((card, i) => (
          <div key={i} className={`bg-white rounded-2xl shadow-lg p-6 border-l-4 border-${card.color}-500`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{card.label}</p>
                <p className="text-3xl font-bold text-gray-900">{card.value}</p>
              </div>
              <card.icon className={`w-8 h-8 text-${card.color}-500`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ---- Documents ----
  const Documents = () => (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Document Management</h1>
      <p className="text-gray-600">Organize and share your business documents securely</p>
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">Document Library here...</div>
    </div>
  );

  // ---- Messages ----
  const Messages = () => (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Messages</h1>
      <p className="text-gray-600">Communicate with potential buyers</p>
      <div className="bg-white rounded-2xl shadow-lg p-6">Messages UI here...</div>
    </div>
  );

  // ---- Role Selection before onboarding ----
  const RoleSelection = () => (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 relative overflow-hidden">
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-40 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
      
      <div className="relative z-10 flex flex-col items-center">
      <h1 className="mb-16 text-5xl font-bold text-gray-800 tracking-tight text-center bg-gradient-to-r from-gray-800 via-blue-800 to-purple-800 bg-clip-text text-transparent">Choose Your Role</h1>
      <div className='flex gap-10'>
        <button 
          onClick={() => setSelectedRole('buyer')} 
          className="group relative px-10 py-6 bg-white text-blue-700 font-bold rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all duration-300 min-w-[200px] border border-blue-100 backdrop-blur-sm"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative z-10 group-hover:text-white transition-colors duration-300 text-lg">
              I am a Buyer
            </span>
        </button>
        <button 
          onClick={() => setSelectedRole('seller')} 
          className="group relative px-10 py-6 bg-white text-green-700 font-bold rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all duration-300 min-w-[200px] border border-green-100 backdrop-blur-sm"
        >
           <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-700 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative z-10 group-hover:text-white transition-colors duration-300 text-lg">
              I am a Seller
            </span>
        </button>
        </div>
      </div>
    </div>
  );

  const ScreenSelector = () => (
    <div className="bg-gray-50 border-b border-gray-200 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-2">
        {[
          { id: 'dashboard', name: '🏠 Dashboard' },
          { id: 'buyer-discovery', name: '🔍 Buyer Discovery' },
          { id: 'deal-process', name: '📊 Deal Process' },
          { id: 'ai-features', name: '🤖 AI Features' },
          { id: 'documents', name: '📄 Documents' },
          { id: 'messages', name: '💬 Messages' }
        ].map(screen => (
          <button
            key={screen.id}
            onClick={() => setActiveScreen(screen.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              activeScreen === screen.id
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200'
            }`}
          >
            {screen.name}
          </button>
        ))}
      </div>
    </div>
  );

  const renderScreen = () => {
    switch (activeScreen) {
      case 'dashboard': return <Dashboard />;
      case 'buyer-discovery': return <BuyerDiscovery />;
      case 'deal-process': return <DealProcess setShowAIChat={setShowAIChat} />;
      case 'ai-features': return <AIFeatures />;
      case 'documents': return <Documents />;
      case 'messages': return <Messages />;
      default: return <Dashboard />;
    }
  };

  // ---- Flow Control ----
  if (needsOnboarding) {
    if (!selectedRole) {
      
      return <RoleSelection />;
    }
    return (
      <RoleOnboardingRouter
        userRole={selectedRole}
        onComplete={(data) => {
          console.log("Onboarding complete:", data);
          setNeedsOnboarding(false);
          setActiveScreen('dashboard');
        }}
      />
    );
  }

  // ---- Main App ----
  return (
    <div className="min-h-screen bg-gray-50">
      
      <Navigation activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
      <ScreenSelector />
      {renderScreen()}
      {showAIChat && (
        <div className="fixed bottom-4 right-4 w-96 h-96 bg-white rounded-2xl shadow-2xl border flex flex-col">
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <h3 className="font-semibold">AI Assistant</h3>
            </div>
            <button onClick={() => setShowAIChat(false)} className="w-6 h-6 bg-gray-100 flex items-center justify-center rounded-full">
              <X className="w-3 h-3" />
            </button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto">
            <div className="bg-gray-100 rounded-lg p-3 mb-4">
              <p className="text-sm text-gray-700">
                Hi! I can help you with buyer analysis, valuation questions, and deal strategy.
              </p>
            </div>
          </div>
          <div className="p-4 border-t">
            <div className="flex space-x-2">
              <input type="text" placeholder="Type your question..." className="flex-1 p-2 border rounded-lg text-sm" />
              <button className="px-3 py-2 bg-blue-600 text-white rounded-lg">
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
