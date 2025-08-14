import React, { useState } from 'react';
import { 
  Brain, MessageCircle, X, BarChart3, TrendingUp, Users, 
  DollarSign, FileText, Paperclip, Send, Download, Eye, Clock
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
  const Documents = () => {
    const [selectedFolder, setSelectedFolder] = useState('all');
    const [uploadProgress, setUploadProgress] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const folders = [
      { id: 'all', name: 'All Documents', count: 24, icon: '📁' },
      { id: 'financial', name: 'Financial', count: 8, icon: '💰' },
      { id: 'legal', name: 'Legal', count: 6, icon: '⚖️' },
      { id: 'operations', name: 'Operations', count: 5, icon: '🔧' },
      { id: 'marketing', name: 'Marketing', count: 3, icon: '📈' },
      { id: 'hr', name: 'HR', count: 2, icon: '👥' }
    ];

    const documents = [
      { id: 1, name: 'Q4 2023 Financial Statement.pdf', type: 'financial', size: '2.4 MB', date: '2024-01-15', status: 'shared', shared: 3, icon: '📊' },
      { id: 2, name: 'Tax Returns 2021-2023.pdf', type: 'financial', size: '1.8 MB', date: '2024-01-14', status: 'private', shared: 0, icon: '📋' },
      { id: 3, name: 'Operating Agreement.docx', type: 'legal', size: '892 KB', date: '2024-01-12', status: 'shared', shared: 2, icon: '📄' },
      { id: 4, name: 'Customer List.xlsx', type: 'operations', size: '1.2 MB', date: '2024-01-10', status: 'shared', shared: 5, icon: '📊' },
      { id: 5, name: 'Brand Guidelines.pdf', type: 'marketing', size: '3.1 MB', date: '2024-01-08', status: 'private', shared: 0, icon: '🎨' },
      { id: 6, name: 'Employee Handbook.pdf', type: 'hr', size: '1.5 MB', date: '2024-01-05', status: 'shared', shared: 1, icon: '👤' }
    ];

    const filteredDocs = documents.filter(doc => 
      (selectedFolder === 'all' || doc.type === selectedFolder) &&
      doc.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleFileUpload = (e) => {
      const file = e.target.files[0];
      if (file) {
        setUploadProgress(0);
        const interval = setInterval(() => {
          setUploadProgress(prev => {
            if (prev >= 100) {
              clearInterval(interval);
              setTimeout(() => setUploadProgress(null), 1000);
              return 100;
            }
            return prev + 10;
          });
        }, 200);
      }
    };

    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Document Management</h1>
          <p className="text-gray-600">Organize and share your business documents securely</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upload Area */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Upload Documents</h3>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-500 transition-colors cursor-pointer">
                <input
                  type="file"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                  multiple
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Paperclip className="w-6 h-6 text-blue-600" />
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-gray-500">
                    PDF, DOCX, XLSX up to 10MB
                  </p>
                </label>
              </div>
              
              {uploadProgress !== null && (
                <div className="mt-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Uploading...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                      style={{width: `${uploadProgress}%`}}
                    ></div>
                  </div>
                </div>
              )}
            </div>

            {/* Folders */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Folders</h3>
              <div className="space-y-2">
                {folders.map(folder => (
                  <button
                    key={folder.id}
                    onClick={() => setSelectedFolder(folder.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                      selectedFolder === folder.id ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">{folder.icon}</span>
                      <span className="font-medium">{folder.name}</span>
                    </div>
                    <span className="text-sm bg-gray-100 px-2 py-1 rounded-full">
                      {folder.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Search and Actions */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1 max-w-md">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search documents..."
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="flex space-x-3">
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2">
                    <FileText className="w-4 h-4" />
                    <span>New Folder</span>
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                    <Send className="w-4 h-4" />
                    <span>Share</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Document List */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-bold text-gray-900">
                  {selectedFolder === 'all' ? 'All Documents' : folders.find(f => f.id === selectedFolder)?.name}
                  <span className="text-sm font-normal text-gray-500 ml-2">
                    ({filteredDocs.length} documents)
                  </span>
                </h3>
              </div>
              
              <div className="divide-y divide-gray-200">
                {filteredDocs.map(doc => (
                  <div key={doc.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 flex-1">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-xl">
                          {doc.icon}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-1">{doc.name}</h4>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span>{doc.size}</span>
                            <span>•</span>
                            <span>{doc.date}</span>
                            <span>•</span>
                            <span className={`flex items-center space-x-1 ${
                              doc.status === 'shared' ? 'text-green-600' : 'text-orange-600'
                            }`}>
                              <div className={`w-2 h-2 rounded-full ${
                                doc.status === 'shared' ? 'bg-green-500' : 'bg-orange-500'
                              }`}></div>
                              <span className="capitalize">{doc.status}</span>
                            </span>
                            {doc.shared > 0 && (
                              <>
                                <span>•</span>
                                <span className="flex items-center space-x-1 text-blue-600">
                                  <Users className="w-3 h-3" />
                                  <span>{doc.shared} shared</span>
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                          <Download className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Storage</p>
                    <p className="text-2xl font-bold text-gray-900">24.8 GB</p>
                  </div>
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <div className="mt-3">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{width: '62%'}}></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">62% of 40 GB used</p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Shared Files</p>
                    <p className="text-2xl font-bold text-gray-900">11</p>
                  </div>
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Recent Activity</p>
                    <p className="text-2xl font-bold text-gray-900">5</p>
                  </div>
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ---- Messages ----
  const Messages = () => {
    const [selectedConversation, setSelectedConversation] = useState(null);
    const [messageText, setMessageText] = useState('');
    const [searchConversations, setSearchConversations] = useState('');

    const conversations = [
      {
        id: 1,
        name: 'Sarah Chen',
        company: 'TechGrow Ventures',
        avatar: '👩‍💼',
        lastMessage: 'I\'d like to schedule a call to discuss the due diligence process.',
        timestamp: '2m ago',
        unread: 2,
        status: 'online',
        dealStage: 'Due Diligence',
        messages: [
          {
            id: 1,
            sender: 'Sarah Chen',
            message: 'Hi! I\'ve reviewed your business profile and I\'m very interested. Can we schedule a call this week?',
            timestamp: '2 days ago',
            type: 'received'
          },
          {
            id: 2,
            sender: 'You',
            message: 'Absolutely! I\'d be happy to discuss our business. What times work best for you?',
            timestamp: '2 days ago',
            type: 'sent'
          },
          {
            id: 3,
            sender: 'Sarah Chen',
            message: 'Perfect! How about Wednesday at 2 PM PST? I\'d also like to discuss the due diligence timeline.',
            timestamp: '1 day ago',
            type: 'received'
          },
          {
            id: 4,
            sender: 'You',
            message: 'Wednesday at 2 PM works great. I\'ll send you a calendar invite. For due diligence, we\'re prepared with all financial documents.',
            timestamp: '1 day ago',
            type: 'sent'
          },
          {
            id: 5,
            sender: 'Sarah Chen',
            message: 'Excellent! I\'d like to schedule a call to discuss the due diligence process.',
            timestamp: '2m ago',
            type: 'received'
          }
        ]
      },
      {
        id: 2,
        name: 'Marcus Rodriguez',
        company: 'Heritage Capital',
        avatar: '👨‍💼',
        lastMessage: 'Thanks for sending the financial projections. Very impressive numbers!',
        timestamp: '1h ago',
        unread: 0,
        status: 'away',
        dealStage: 'Initial Review',
        messages: [
          {
            id: 1,
            sender: 'Marcus Rodriguez',
            message: 'Hello! Your business caught my attention. Could you share some high-level financials?',
            timestamp: '3 days ago',
            type: 'received'
          },
          {
            id: 2,
            sender: 'You',
            message: 'Hi Marcus! I\'d be happy to share our financial overview. Let me send you our executive summary.',
            timestamp: '3 days ago',
            type: 'sent'
          },
          {
            id: 3,
            sender: 'Marcus Rodriguez',
            message: 'Thanks for sending the financial projections. Very impressive numbers!',
            timestamp: '1h ago',
            type: 'received'
          }
        ]
      },
      {
        id: 3,
        name: 'Jennifer Kim',
        company: 'Kim Ventures',
        avatar: '👩‍💼',
        lastMessage: 'Looking forward to our meeting tomorrow!',
        timestamp: '3h ago',
        unread: 0,
        status: 'offline',
        dealStage: 'Negotiation',
        messages: [
          {
            id: 1,
            sender: 'Jennifer Kim',
            message: 'Hi there! I love what you\'ve built. Let\'s discuss acquisition terms.',
            timestamp: '1 week ago',
            type: 'received'
          },
          {
            id: 2,
            sender: 'You',
            message: 'Thank you! I\'m excited to explore this opportunity with you.',
            timestamp: '1 week ago',
            type: 'sent'
          },
          {
            id: 3,
            sender: 'Jennifer Kim',
            message: 'Looking forward to our meeting tomorrow!',
            timestamp: '3h ago',
            type: 'received'
          }
        ]
      },
      {
        id: 4,
        name: 'David Park',
        company: 'Growth Partners',
        avatar: '👨‍💼',
        lastMessage: 'Can you provide more details about your customer acquisition cost?',
        timestamp: '1d ago',
        unread: 1,
        status: 'online',
        dealStage: 'Initial Interest',
        messages: [
          {
            id: 1,
            sender: 'David Park',
            message: 'Hello! I came across your listing and I\'m interested in learning more about your business model.',
            timestamp: '2 days ago',
            type: 'received'
          },
          {
            id: 2,
            sender: 'You',
            message: 'Hi David! I\'d be happy to share more details. What specific areas are you most interested in?',
            timestamp: '2 days ago',
            type: 'sent'
          },
          {
            id: 3,
            sender: 'David Park',
            message: 'Can you provide more details about your customer acquisition cost?',
            timestamp: '1d ago',
            type: 'received'
          }
        ]
      }
    ];

    const filteredConversations = conversations.filter(conv =>
      conv.name.toLowerCase().includes(searchConversations.toLowerCase()) ||
      conv.company.toLowerCase().includes(searchConversations.toLowerCase())
    );

    const sendMessage = () => {
      if (!messageText.trim() || !selectedConversation) return;
      
      // In a real app, this would send to backend
      const newMessage = {
        id: Date.now(),
        sender: 'You',
        message: messageText,
        timestamp: 'Just now',
        type: 'sent'
      };
      
      // Update the conversation (in real app, this would update state properly)
      selectedConversation.messages.push(newMessage);
      setMessageText('');
    };

    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Messages</h1>
          <p className="text-gray-600">Communicate with potential buyers and manage your conversations</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden" style={{ height: '700px' }}>
          <div className="flex h-full">
            {/* Conversations Sidebar */}
            <div className="w-1/3 border-r border-gray-200 flex flex-col">
              {/* Search */}
              <div className="p-4 border-b border-gray-200">
                <input
                  type="text"
                  value={searchConversations}
                  onChange={(e) => setSearchConversations(e.target.value)}
                  placeholder="Search conversations..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Conversation List */}
              <div className="flex-1 overflow-y-auto">
                {filteredConversations.map(conversation => (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation)}
                    className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                      selectedConversation?.id === conversation.id ? 'bg-blue-50 border-r-4 border-r-blue-500' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="relative">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-lg">
                          {conversation.avatar}
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                          conversation.status === 'online' ? 'bg-green-500' :
                          conversation.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                        }`}></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-gray-900 truncate">{conversation.name}</h4>
                          <span className="text-xs text-gray-500">{conversation.timestamp}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">{conversation.company}</p>
                        <p className="text-sm text-gray-600 truncate mb-2">{conversation.lastMessage}</p>
                        <div className="flex items-center justify-between">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            conversation.dealStage === 'Due Diligence' ? 'bg-blue-100 text-blue-600' :
                            conversation.dealStage === 'Negotiation' ? 'bg-green-100 text-green-600' :
                            conversation.dealStage === 'Initial Review' ? 'bg-yellow-100 text-yellow-600' :
                            'bg-gray-100 text-gray-600'
                          }`}>
                            {conversation.dealStage}
                          </span>
                          {conversation.unread > 0 && (
                            <div className="w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                              {conversation.unread}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Message Area */}
            <div className="flex-1 flex flex-col">
              {selectedConversation ? (
                <>
                  {/* Message Header */}
                  <div className="p-4 border-b border-gray-200 bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white">
                            {selectedConversation.avatar}
                          </div>
                          <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                            selectedConversation.status === 'online' ? 'bg-green-500' :
                            selectedConversation.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                          }`}></div>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{selectedConversation.name}</h3>
                          <p className="text-sm text-gray-600">{selectedConversation.company}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="px-3 py-1 bg-blue-100 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors">
                          Schedule Call
                        </button>
                        <button className="px-3 py-1 bg-green-100 text-green-600 rounded-lg text-sm font-medium hover:bg-green-200 transition-colors">
                          Share Documents
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {selectedConversation.messages.map(message => (
                      <div key={message.id} className={`flex ${message.type === 'sent' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[70%] ${
                          message.type === 'sent'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-900'
                        } rounded-2xl px-4 py-2`}>
                          <p className="text-sm">{message.message}</p>
                          <p className={`text-xs mt-1 ${
                            message.type === 'sent' ? 'text-blue-200' : 'text-gray-500'
                          }`}>
                            {message.timestamp}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-gray-200">
                    <div className="flex space-x-3">
                      <input
                        type="text"
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                        placeholder="Type your message..."
                        className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <button
                        onClick={sendMessage}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send</span>
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MessageCircle className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a conversation</h3>
                    <p className="text-gray-600">Choose a conversation from the sidebar to start messaging</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Chats</p>
                <p className="text-2xl font-bold text-gray-900">4</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Unread Messages</p>
                <p className="text-2xl font-bold text-gray-900">3</p>
              </div>
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <span className="text-red-600 font-bold">!</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Response Rate</p>
                <p className="text-2xl font-bold text-gray-900">98%</p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg. Response</p>
                <p className="text-2xl font-bold text-gray-900">2h</p>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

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
