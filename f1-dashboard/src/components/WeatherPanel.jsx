import React from 'react';
import './WeatherPanel.css';

const WeatherPanel = ({ weather, tyreDistribution }) => {
  const getRainLevel = (rain) => {
    if (rain < 0.1) return 'Dry';
    if (rain < 0.3) return 'Light Rain';
    if (rain < 0.6) return 'Heavy Rain';
    return 'Storm';
  };

  const getTyreEmoji = (tyre) => {
    const emojis = {
      'SOFT': '🔴',
      'MEDIUM': '🟡',
      'HARD': '⚪',
      'WET': '🟢'
    };
    return emojis[tyre] || '⚫';
  };

  return (
    <div className="weather-panel">
      <div className="weather-section">
        <h3>Weather Conditions</h3>
        <div className="weather-grid">
          <div className="weather-item">
            <span className="weather-icon">🌧️</span>
            <div className="weather-details">
              <span className="weather-label">Conditions</span>
              <span className="weather-value">{getRainLevel(weather.rain)}</span>
            </div>
          </div>
          <div className="weather-item">
            <span className="weather-icon">🌡️</span>
            <div className="weather-details">
              <span className="weather-label">Track Temp</span>
              <span className="weather-value">{weather.track_temp.toFixed(1)}°C</span>
            </div>
          </div>
          <div className="weather-item">
            <span className="weather-icon">💨</span>
            <div className="weather-details">
              <span className="weather-label">Wind</span>
              <span className="weather-value">{weather.wind.toFixed(1)} m/s</span>
            </div>
          </div>
          <div className="weather-item">
            <span className="weather-icon">💧</span>
            <div className="weather-details">
              <span className="weather-label">Rain Level</span>
              <span className="weather-value">{(weather.rain * 100).toFixed(0)}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="tyre-section">
        <h3>Tyre Distribution</h3>
        <div className="tyre-grid">
          {Object.entries(tyreDistribution).map(([tyre, count]) => (
            <div key={tyre} className="tyre-item">
              <span className="tyre-emoji">{getTyreEmoji(tyre)}</span>
              <span className="tyre-name">{tyre}</span>
              <span className="tyre-count">{count} cars</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherPanel;
