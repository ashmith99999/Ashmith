
import React from 'react';
import { WeatherData } from '../../types';

interface WeatherTabProps {
  weatherData: WeatherData | null;
}

const WeatherTab: React.FC<WeatherTabProps> = ({ weatherData }) => {
  if (!weatherData) {
    return <div className="text-center p-12 bg-white rounded-2xl">Loading weather data...</div>;
  }
  
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
        <span className="text-4xl">🌦️</span>
        5-Day Weather Forecast
      </h2>

      <div className="grid md:grid-cols-5 gap-4">
        {weatherData.forecast.map((day, i) => (
          <div
            key={i}
            className={`rounded-2xl p-6 border-2 transition-all ${
              day.ideal
                ? 'bg-green-50 border-green-300'
                : 'bg-red-50 border-red-300'
            }`}
          >
            <div className="text-center mb-3">
              <div className="text-sm font-semibold text-gray-600 mb-1">{day.day}</div>
              <div className="text-5xl mb-2">{day.icon}</div>
              <div className="text-xl font-bold text-gray-800">{day.temp}°C</div>
            </div>
            <div className="text-center text-sm text-gray-700 mb-2">{day.condition}</div>
            <div className="text-center text-xs text-blue-600 font-semibold mb-2">
              💧 {day.rainfall}% rain chance
            </div>
            {day.alert && (
              <div className="mt-2 p-2 bg-red-100 rounded-lg text-xs text-red-700 font-semibold text-center">
                ⚠️ {day.alert}
              </div>
            )}
            {day.ideal && (
              <div className="mt-2 p-2 bg-green-100 rounded-lg text-xs text-green-700 font-semibold text-center">
                ✓ Good for work
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherTab;
