import React, { useState, useEffect } from 'react';
import { User, Booking, Notification, Machinery, UserRole, WeatherData, CollectiveBooking } from '../types';
import { Tractor, User as UserIcon, Bell, LogOut, BookOpen } from 'lucide-react';
import PaymentModal from './PaymentModal';
import CollectiveModal from './CollectiveModal';
import HomeTab from './tabs/HomeTab';
import CatalogTab from './tabs/CatalogTab';
import RecommendTab from './tabs/RecommendTab';
import WeatherTab from './tabs/WeatherTab';
import YieldTab from './tabs/YieldTab';
import TrainingTab from './tabs/TrainingTab';

interface MainAppProps {
  onLogout: () => void;
  onNavigateToProfile: () => void;
  userRole: UserRole;
  currentUser: User;
  bookings: Booking[];
  notifications: Notification[];
  onBooking: (machinery: Machinery) => void;
  machinery: Machinery[];
}

type ActiveTab = 'home' | 'catalog' | 'recommend' | 'weather' | 'yield' | 'training';

const MainApp: React.FC<MainAppProps> = ({ onLogout, onNavigateToProfile, currentUser, bookings, notifications, onBooking, machinery }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedMachinery, setSelectedMachinery] = useState<Machinery | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [collectiveBookings, setCollectiveBookings] = useState<CollectiveBooking[]>([]);
  const [showCollectiveModal, setShowCollectiveModal] = useState(false);
  const [selectedCollective, setSelectedCollective] = useState<CollectiveBooking | null>(null);

  useEffect(() => {
    // Simulating API calls
    setWeatherData({
      current: { temp: 28, condition: 'Sunny' },
      forecast: [
        { day: 'Today', condition: 'Sunny', temp: 28, rainfall: 0, icon: '☀️', ideal: true },
        { day: 'Tomorrow', condition: 'Cloudy', temp: 27, rainfall: 10, icon: '⛅', ideal: true },
        { day: 'Day 3', condition: 'Heavy Rain', temp: 24, rainfall: 85, icon: '🌧️', ideal: false, alert: 'Not suitable for field work' },
        { day: 'Day 4', condition: 'Rain', temp: 23, rainfall: 60, icon: '🌦️', ideal: false },
        { day: 'Day 5', condition: 'Cloudy', temp: 26, rainfall: 20, icon: '☁️', ideal: true },
      ],
      recommendation: 'Book machinery today or tomorrow before heavy rain!',
      urgency: 'high'
    });

    setCollectiveBookings([
      {
        id: 1, machinery: 'Combine Harvester', machineryId: 3, location: 'Mysuru', distance: 145, originalPrice: 3500, sharedPrice: 1200, currentMembers: 2, requiredMembers: 3, savings: 2300, date: '2025-10-08', members: ['Manjunath K', 'Ravi Kumar'], timeLeft: '2 days'
      },
      {
        id: 2, machinery: 'John Deere 5075E', machineryId: 1, location: 'Devanahalli', distance: 42, originalPrice: 1200, sharedPrice: 600, currentMembers: 1, requiredMembers: 2, savings: 600, date: '2025-10-06', members: ['Rajesh Kumar'], timeLeft: '4 days'
      },
    ]);
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRentClick = (machine: Machinery) => {
    setSelectedMachinery(machine);
    setShowPaymentModal(true);
  };

  const handlePaymentComplete = () => {
    if (selectedMachinery) {
      onBooking(selectedMachinery);
      setShowPaymentModal(false);
      setSelectedMachinery(null);
    }
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'home':
        return <HomeTab
          currentUser={currentUser}
          bookings={bookings}
          weatherData={weatherData}
          collectiveBookings={collectiveBookings}
          machinery={machinery}
          setActiveTab={setActiveTab}
          setSelectedCollective={setSelectedCollective}
          setShowCollectiveModal={setShowCollectiveModal}
        />;
      case 'catalog':
        return <CatalogTab machinery={machinery} handleRentClick={handleRentClick} />;
      case 'recommend':
        return <RecommendTab machinery={machinery} weatherData={weatherData} handleRentClick={handleRentClick} />;
      case 'weather':
        return <WeatherTab weatherData={weatherData} />;
      case 'yield':
        return <YieldTab machinery={machinery} weatherData={weatherData} handleRentClick={handleRentClick} />;
      case 'training':
        return <TrainingTab currentUser={currentUser} bookings={bookings} machinery={machinery} />;
      default:
        return null;
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <header className="bg-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-green-500 p-2 rounded-xl">
                <Tractor className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">AgriRent</h1>
                <p className="text-xs text-gray-500">Smart Machinery Rental</p>
              </div>
            </div>
            
            <nav className="flex gap-2 items-center">
              {(['home', 'catalog', 'recommend', 'weather', 'yield', 'training'] as ActiveTab[]).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-xl font-medium capitalize transition-all ${
                    activeTab === tab ? 'bg-green-500 text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {tab}
                </button>
              ))}
              
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 rounded-xl text-gray-600 hover:bg-gray-100 relative"
                >
                  <Bell size={20} />
                  {notifications.length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
                  )}
                   {notifications.length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  )}
                </button>
                
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border p-4 z-50">
                    <h3 className="font-bold text-gray-800 mb-3">Notifications</h3>
                    <div className="space-y-2">
                      {notifications.map(notif => (
                        <div key={notif.id} className="p-3 rounded-xl border-2 border-blue-100 bg-blue-50">
                          <p className="text-sm text-gray-800">{notif.message}</p>
                          <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={onNavigateToProfile}
                className="px-5 py-2 bg-purple-500 text-white rounded-xl hover:bg-purple-600 transition-all flex items-center gap-2"
              >
                <UserIcon size={18} />
                Profile
              </button>

              <button
                onClick={onLogout}
                className="px-5 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all flex items-center gap-2"
              >
                <LogOut size={18} />
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {renderActiveTab()}
      </main>

      {showPaymentModal && selectedMachinery && (
        <PaymentModal 
          machinery={selectedMachinery}
          onClose={() => setShowPaymentModal(false)}
          onComplete={handlePaymentComplete}
        />
      )}

      {showCollectiveModal && selectedCollective && (
        <CollectiveModal 
          collective={selectedCollective}
          machinery={machinery}
          currentUser={currentUser}
          onClose={() => setShowCollectiveModal(false)}
          onJoin={() => {
            const machine = machinery.find(m => m.id === selectedCollective.machineryId);
            if (machine) {
              setSelectedMachinery({...machine, price: selectedCollective.sharedPrice});
              setShowCollectiveModal(false);
              setShowPaymentModal(true);
            }
          }}
        />
      )}
    </div>
  );
};

export default MainApp;