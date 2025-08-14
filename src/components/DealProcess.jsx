import React, { useState } from 'react';
import { 
  Check, Clock, AlertCircle, Upload, Download, Eye, 
  CheckCircle, FileText, MessageSquare, Calendar, 
  Brain
} from 'lucide-react';

const DealProcess = ({ setShowAIChat }) => {
  const [dealStage, setDealStage] = useState(2);
  const [uploadedDocs, setUploadedDocs] = useState([]);

  const stages = [
    { id: 1, name: 'Initial Interest', status: 'completed', date: '2024-01-15' },
    { id: 2, name: 'NDA Signed', status: 'completed', date: '2024-01-18' },
    { id: 3, name: 'Due Diligence', status: 'active', date: '2024-01-22' },
    { id: 4, name: 'Letter of Intent', status: 'pending', date: null },
    { id: 5, name: 'Final Negotiations', status: 'pending', date: null },
    { id: 6, name: 'Closing', status: 'pending', date: null }
  ];

  const documents = [
    { name: 'Financial Statements (2021-2023)', type: 'Financial', status: 'uploaded', size: '2.4 MB' },
    { name: 'Tax Returns', type: 'Financial', status: 'uploaded', size: '1.8 MB' },
    { name: 'Customer Contracts', type: 'Legal', status: 'pending', size: null },
    { name: 'Employee Agreements', type: 'HR', status: 'uploaded', size: '892 KB' },
    { name: 'Intellectual Property', type: 'Legal', status: 'pending', size: null },
    { name: 'Insurance Policies', type: 'Legal', status: 'uploaded', size: '1.2 MB' }
  ];

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Deal Management</h1>
        <p className="text-gray-600">Track your active deals and manage the acquisition process</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Deal Pipeline */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Deal Pipeline</h2>
            <div className="space-y-4">
              {stages.map((stage) => (
                <div key={stage.id} className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm ${
                    stage.status === 'completed' ? 'bg-green-500 text-white' :
                    stage.status === 'active' ? 'bg-blue-600 text-white' :
                    'bg-gray-200 text-gray-500'
                  }`}>
                    {stage.status === 'completed' ? <Check className="w-5 h-5" /> : stage.id}
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-semibold ${
                      stage.status === 'active' ? 'text-blue-600' : 'text-gray-900'
                    }`}>
                      {stage.name}
                    </h3>
                    {stage.date && (
                      <p className="text-sm text-gray-500">{stage.date}</p>
                    )}
                  </div>
                  {stage.status === 'active' && (
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse"></div>
                      <span className="text-sm text-blue-600 font-medium">In Progress</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Document Management */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Documents</h2>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <Upload className="w-4 h-4" />
                <span>Upload</span>
              </button>
            </div>
            <div className="space-y-3">
              {documents.map((doc, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <FileText className="w-5 h-5 text-gray-400" />
                    <div>
                      <h4 className="font-semibold text-gray-900">{doc.name}</h4>
                      <p className="text-sm text-gray-500">{doc.type} {doc.size && `• ${doc.size}`}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {doc.status === 'uploaded' ? (
                      <div className="flex items-center space-x-1 text-green-600">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">Uploaded</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1 text-orange-600">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm font-medium">Pending</span>
                      </div>
                    )}
                    <button className="p-1 text-gray-400 hover:text-gray-600">
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Active Deal Summary */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Active Deal</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white">
                    👩‍💼
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Sarah Chen</h4>
                    <p className="text-sm text-gray-600">TechGrow Ventures</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Estimated Value:</span>
                    <span className="font-semibold">$15M - $25M</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Timeline:</span>
                    <span className="font-semibold">60-90 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Progress:</span>
                    <span className="font-semibold text-blue-600">50%</span>
                  </div>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{width: '50%'}}></div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full px-4 py-3 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors flex items-center space-x-2">
                <MessageSquare className="w-4 h-4" />
                <span>Send Update</span>
              </button>
              <button className="w-full px-4 py-3 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Schedule Call</span>
              </button>
              <button className="w-full px-4 py-3 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors flex items-center space-x-2">
                <FileText className="w-4 h-4" />
                <span>Generate Report</span>
              </button>
            </div>
          </div>

          {/* AI Assistant */}
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-200">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">AI Assistant</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Get AI-powered insights and recommendations for your deal.
            </p>
            <button 
              onClick={() => setShowAIChat && setShowAIChat(true)}
              className="w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-colors"
            >
              Chat with AI
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealProcess;