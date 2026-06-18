import React from 'react';
import peysazh from './assets/peysazh.png'

export default function Footer() {
  return (
    <footer className="bg-white text-gray-600 pt-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl font-bold text-black flex items-center gap-1">
                🌴 Travila
              </span>
            </div>
            <div className="space-y-3 text-sm">
              <p>📍 4517 Washington Ave. Manchester, Kentucky 39495</p>
              <p>⏰ Hours: 8:00 - 17:00, Mon - Sat</p>
              <p>✉️ support@travila.com</p>
            </div>
          </div>

          <div>
            <h3 className="text-black font-semibold mb-4">Services</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <a href="#" className="hover:text-black">Tour Guide</a>
              <a href="#" className="hover:text-black">Ticket Booking</a>
              <a href="#" className="hover:text-black">Tour Booking</a>
              <a href="#" className="hover:text-black">Rental Services</a>
              <a href="#" className="hover:text-black">Hotel Booking</a>
              <a href="#" className="hover:text-black">Travel plane</a>
            </div>
          </div>

          <div>
            <h3 className="text-black font-semibold mb-4">Subscribe For Newsletter</h3>
            <div className="flex items-center border border-gray-300 rounded-full p-1 mb-2 max-w-md">
              <input type="email" placeholder="Enter your email" className="w-full pl-4 pr-2 py-2 text-sm rounded-full outline-none" />
              <button className="bg-black text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-800">
                Subscribe
              </button>
            </div>
            <p className="text-xs text-gray-400">No ads. No trails. No commitments</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-t border-gray-200">
          <div>
            <h4 className="text-black font-semibold mb-3">Follow us</h4>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-content-center hover:bg-gray-200 text-black font-bold text-sm">i</a>
              <a href="#" className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-content-center hover:bg-gray-200 text-black font-bold text-sm">f</a>
              <a href="#" className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-content-center hover:bg-gray-200 text-black font-bold text-sm">t</a>
              <a href="#" className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-content-center hover:bg-gray-200 text-black font-bold text-sm">y</a>
            </div>
          </div>

          <div>
            <h4 className="text-black font-semibold mb-1">📞 Need help? Call us</h4>
            <p className="text-xl font-bold text-amber-500">1-800-222-8888</p>
          </div>

          <div>
            <h4 className="text-black font-semibold mb-3">Payments</h4>
            <div className="flex gap-2 flex-wrap">
              <span className="border border-gray-200 px-3 py-1 rounded text-xs font-bold text-blue-600">PayPal</span>
              <span className="border border-gray-200 px-3 py-1 rounded text-xs font-bold text-indigo-500">stripe</span>
              <span className="border border-gray-200 px-3 py-1 rounded text-xs font-bold text-red-500">mastercard</span>
              <span className="border border-gray-200 px-3 py-1 rounded text-xs font-bold text-purple-700">Skrill</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center py-6 border-t border-gray-200 text-xs text-gray-400 gap-4">
          <p>© 2024 Travila Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-black">Terms</a>
            <a href="#" className="hover:text-black">Privacy policy</a>
            <a href="#" className="hover:text-black">Legal notice</a>
            <a href="#" className="hover:text-black">Accessibility</a>
          </div>
        </div>
      </div>

      <div className="w-full mt-4">
        <img src={peysazh} alt="Forest Background" className="w-full h-auto block" />
      </div>
    </footer>
  );
}