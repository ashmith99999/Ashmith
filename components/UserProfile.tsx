
import React from 'react';
import { User, Booking } from '../types';
import { Phone, Calendar, Package, Clock } from 'lucide-react';

interface UserProfileProps {
  onBack: () => void;
  onLogout: () => void;
  currentUser: User;
  bookings: Booking[];
}

const UserProfile: React.FC<UserProfileProps> = ({ onBack, onLogout, currentUser, bookings }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
            <div className="flex gap-3">
              <button
                onClick={onBack}
                className="px-5 py-2 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-all"
              >
                Back
              </button>
              <button
                onClick={onLogout}
                className="px-5 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-4xl font-bold ring-4 ring-purple-200">
                {currentUser?.name?.charAt(0).toUpperCase()}
              </div>
              <h2 className="text-2xl font-bold text-gray-800">{currentUser?.name}</h2>
              <p className="text-gray-600">{currentUser?.email}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <Phone className="text-purple-500" size={20} />
                <div>
                  <div className="text-xs text-gray-500">Phone</div>
                  <div className="font-semibold text-gray-800">{currentUser?.phone}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <Calendar className="text-purple-500" size={20} />
                <div>
                  <div className="text-xs text-gray-500">Member Since</div>
                  <div className="font-semibold text-gray-800">{currentUser?.memberSince}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <Package className="text-purple-500" size={20} />
                <div>
                  <div className="text-xs text-gray-500">Total Bookings</div>
                  <div className="font-semibold text-gray-800">{currentUser?.totalBookings}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Booking History</h3>
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className={`p-6 rounded-xl border-2 ${
                    booking.status === 'upcoming'
                      ? 'border-blue-200 bg-blue-50'
                      : 'border-green-200 bg-green-50'
                  }`}
                >
                  <div className="flex justify-between">
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-800 mb-2">{booking.machinery}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar size={16} />
                          {booking.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={16} />
                          {booking.duration} days
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        booking.status === 'upcoming'
                          ? 'bg-blue-500 text-white'
                          : 'bg-green-500 text-white'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-gray-800">₹{booking.price}</div>
                      <div className="text-xs text-gray-500">per day</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
