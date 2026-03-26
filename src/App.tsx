/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-indigo-600 mb-2">EarnMaster Pro</h1>
        <p className="text-gray-600 mb-8">Welcome to your complete earning platform. Access the panels below:</p>
        
        <div className="space-y-4">
          <a 
            href="/user_panel.html" 
            className="block w-full py-4 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-lg"
          >
            📱 Open User Panel
          </a>
          
          <a 
            href="/admin_panel.html" 
            className="block w-full py-4 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors shadow-lg"
          >
            🔐 Open Admin Panel
          </a>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-100 text-sm text-gray-400">
          Built with Firebase Realtime Database
        </div>
      </div>
    </div>
  );
}
