import React from 'react';
import { useRaceData } from './hooks/useRaceData';
import TrackView from './components/TrackView';
import Leaderboard from './components/Leaderboard';
import WeatherPanel from './components/WeatherPanel';
import ConnectionStatus from './components/ConnectionStatus';
import './App.css';

const WS_URL = 'ws://localhost:8000/ws';

function App() {
  const { 
    isConnected, 
    error, 
    trackData, 
    raceState, 
    resetRace 
  } = useRaceData(WS_URL);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🏎️ F1 Live Race Dashboard</h1>
          <p className="subtitle">Real-time WebSocket Simulation</p>
        </div>
      </header>

      <ConnectionStatus 
        isConnected={isConnected} 
        error={error}
        onReset={resetRace}
      />

      <div className="dashboard-grid">
        <div className="track-section">
          {trackData ? (
            <TrackView 
              trackData={trackData} 
              cars={raceState.cars}
            />
          ) : (
            <div className="loading-placeholder">
              <div className="spinner"></div>
              <p>Loading track data...</p>
            </div>
          )}
        </div>

        <div className="side-panel">
          <Leaderboard 
            cars={raceState.cars}
            raceTime={raceState.time}
            totalLaps={raceState.total_laps}
          />
        </div>

        <div className="weather-section">
          <WeatherPanel 
            weather={raceState.weather}
            tyreDistribution={raceState.tyre_distribution}
          />
        </div>
      </div>

      <footer className="app-footer">
        <p>Built with React Hooks + WebSockets | Data updates in real-time</p>
      </footer>
    </div>
  );
}

export default App;
