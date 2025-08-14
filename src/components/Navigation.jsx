import React, { useState } from 'react';
import { Home, Search, MessageCircle, FileText, MessageSquare, Bell, Settings, Menu, X } from 'lucide-react';

const Navigation = ({ activeScreen, setActiveScreen }) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const NavLink = ({ icon: Icon, text, screenId, active = false, badge }) => (
    <button 
      onClick={() => {
        setActiveScreen && setActiveScreen(screenId);
        setShowMobileMenu(false);
      }}
      className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors relative w-full md:w-auto
      ${active ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'}`}>
      <Icon className="w-4 h-4" />
      <span>{text}</span>
      {badge && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
          {badge}
        </span>
      )}
    </button>
  );

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <button 
              onClick={() => setActiveScreen('dashboard')}
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
            >
              DealMatch
            </button>
            <div className="hidden md:flex space-x-6">
              <NavLink icon={Home} text="Dashboard" screenId="dashboard" active={activeScreen === 'dashboard'} />
              <NavLink icon={Search} text="Discover" screenId="buyer-discovery" active={activeScreen === 'buyer-discovery'} />
              <NavLink icon={MessageCircle} text="Deals" screenId="deal-process" active={activeScreen === 'deal-process'} badge="3" />
              <NavLink icon={FileText} text="Documents" screenId="documents" active={activeScreen === 'documents'} />
              <NavLink icon={MessageSquare} text="Messages" screenId="messages" active={activeScreen === 'messages'} />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {/* Mobile menu button */}
            <button 
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2 text-gray-400 hover:text-gray-600"
            >
              {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Notifications */}
            <div className="relative hidden md:block">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 text-gray-400 hover:text-gray-600 relative"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                  <div className="px-4 py-2 border-b border-gray-200">
                    <h3 className="font-semibold text-gray-900">Notifications</h3>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {[
                      { text: 'New buyer match: Sarah Chen', time: '5m ago', unread: true },
                      { text: 'Document request from Marcus Rodriguez', time: '1h ago', unread: true },
                      { text: 'Call scheduled for tomorrow', time: '2h ago', unread: false }
                    ].map((notif, index) => (
                      <div key={index} className={`px-4 py-3 hover:bg-gray-50 cursor-pointer ${notif.unread ? 'bg-blue-50' : ''}`}>
                        <p className="text-sm text-gray-900">{notif.text}</p>
                        <p className="text-xs text-gray-500">{notif.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <button className="hidden md:block p-2 text-gray-400 hover:text-gray-600">
              <Settings className="w-5 h-5" />
            </button>
            
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm cursor-pointer">
              JD
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {showMobileMenu && (
          <div className="md:hidden border-t border-gray-200 py-4 space-y-2">
            <NavLink icon={Home} text="Dashboard" screenId="dashboard" active={activeScreen === 'dashboard'} />
            <NavLink icon={Search} text="Discover" screenId="buyer-discovery" active={activeScreen === 'buyer-discovery'} />
            <NavLink icon={MessageCircle} text="Deals" screenId="deal-process" active={activeScreen === 'deal-process'} badge="3" />
            <NavLink icon={FileText} text="Documents" screenId="documents" active={activeScreen === 'documents'} />
            <NavLink icon={MessageSquare} text="Messages" screenId="messages" active={activeScreen === 'messages'} />
            <div className="border-t border-gray-200 pt-2 mt-2">
              <button className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-blue-600 w-full">
                <Bell className="w-4 h-4" />
                <span className="text-sm font-medium">Notifications</span>
              </button>
              <button className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-blue-600 w-full">
                <Settings className="w-4 h-4" />
                <span className="text-sm font-medium">Settings</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;