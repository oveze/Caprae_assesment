import React from 'react';
import { AlertTriangle, UserX } from 'lucide-react';
import BuyerOnboarding from './BuyerOnboarding';
import SellerOnboarding from './SellerOnboarding';

/**
 * Props:
 * - userRole: "buyer" or "seller"
 * - onComplete: function(formData) -> called when onboarding finishes
 */
const RoleOnboardingRouter = ({ userRole, onComplete }) => {
  if (!userRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-900 via-purple-900 to-fuchsia-900 flex items-center justify-center p-6 relative overflow-hidden">
        <div className="max-w-md w-full relative z-10">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500 rounded-full opacity-10 animate-pulse blur-3xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full opacity-10 animate-pulse delay-1000 blur-3xl"></div>
            <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-indigo-500 rounded-full opacity-10 animate-pulse delay-500 blur-3xl"></div>
          </div>

          {/* Main error card */}
          <div className="relative bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl shadow-2xl border border-white border-opacity-20 overflow-hidden">
            {/* Header with gradient */}
            <div className="bg-gradient-to-r from-orange-500 to-red-500 px-8 py-6">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <AlertTriangle className="w-7 h-7 text-white drop-shadow-lg" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white drop-shadow-lg">Role Required</h2>
                  <p className="text-orange-100 drop-shadow-sm">Please select your role to continue</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 text-center">
              <div className="mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 bg-opacity-20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <UserX className="w-10 h-10 text-white drop-shadow-lg" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 drop-shadow-lg">No Role Selected</h3>
                <p className="text-gray-200 leading-relaxed drop-shadow-sm">
                  To get started with the onboarding process, please choose whether you're a buyer looking to acquire businesses or a seller ready to sell your business.
                </p>
              </div>

              {/* Action hint */}
              <div className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-opacity-20 backdrop-blur-sm rounded-2xl p-6 border border-blue-400 border-opacity-30 shadow-lg">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 shadow-lg">
                    <span className="text-white text-sm font-bold">!</span>
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-white mb-1 drop-shadow-sm">Next Steps</h4>
                    <p className="text-blue-100 text-sm drop-shadow-sm">
                      Go back to the role selection screen to choose between "Buyer" or "Seller" and start your personalized onboarding experience.
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative bouncing dots */}
              <div className="mt-8 flex justify-center space-x-2">
                <div className="w-2 h-2 bg-white bg-opacity-60 rounded-full animate-bounce shadow-sm"></div>
                <div className="w-2 h-2 bg-white bg-opacity-80 rounded-full animate-bounce delay-100 shadow-sm"></div>
                <div className="w-2 h-2 bg-white rounded-full animate-bounce delay-200 shadow-sm"></div>
              </div>
            </div>

            {/* Footer gradient */}
            <div className="h-1 bg-gradient-to-r from-orange-500 to-red-500"></div>
          </div>

          {/* Help text */}
          <div className="text-center mt-6">
            <p className="text-gray-300 text-sm drop-shadow-sm">
              Need help? Our onboarding process is designed to be quick and easy.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // When userRole is set
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100">
      {/* Role indicator */}
      <div className="fixed top-4 left-4 z-50">
        <div
          className={`px-6 py-3 rounded-full text-sm font-medium shadow-xl border-2 backdrop-blur-sm transition-all duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500 ${
            userRole === 'buyer'
              ? 'bg-blue-500 bg-opacity-90 text-white border-blue-300 shadow-blue-200'
              : 'bg-green-500 bg-opacity-90 text-white border-green-300 shadow-green-200'
          }`}
          tabIndex={0} // Accessible focus
        >
          <div className="flex items-center space-x-3">
            <div
              className={`w-3 h-3 rounded-full animate-pulse ${
                userRole === 'buyer' ? 'bg-blue-200' : 'bg-green-200'
              }`}
            ></div>
            <span className="capitalize font-semibold drop-shadow-sm">{userRole} Onboarding</span>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full opacity-20 animate-pulse blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-br from-indigo-200 to-pink-200 rounded-full opacity-25 animate-pulse delay-1000 blur-3xl"></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-gradient-to-br from-purple-200 to-blue-200 rounded-full opacity-30 animate-pulse delay-500 blur-3xl"></div>
      </div>

      {/* Content container */}
      <div className="relative z-10 pt-20 pb-8 px-4">
        <div className="max-w-4xl mx-auto">
          {userRole === 'buyer' ? (
            <div className="transform transition-all duration-500 hover:scale-[1.01]">
              <BuyerOnboarding onComplete={onComplete} />
            </div>
          ) : (
            <div className="transform transition-all duration-500 hover:scale-[1.01]">
              <SellerOnboarding onComplete={onComplete} />
            </div>
          )}
        </div>
      </div>

      {/* Floating accents */}
      <div className="fixed bottom-8 right-8 pointer-events-none">
        <div
          className={`w-4 h-4 rounded-full animate-bounce opacity-60 ${
            userRole === 'buyer' ? 'bg-blue-400' : 'bg-green-400'
          }`}
        ></div>
      </div>
      <div className="fixed bottom-12 right-16 pointer-events-none">
        <div
          className={`w-2 h-2 rounded-full animate-bounce delay-300 opacity-40 ${
            userRole === 'buyer' ? 'bg-blue-300' : 'bg-green-300'
          }`}
        ></div>
      </div>
    </div>
  );
};

export default RoleOnboardingRouter;
