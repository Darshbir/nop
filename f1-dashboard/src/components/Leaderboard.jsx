import React from 'react';
import './Leaderboard.css';

const Leaderboard = ({ cars, raceTime, totalLaps }) => {
  const sortedCars = [...cars].sort((a, b) => a.position - b.position);

  const getTyreColor = (tyre) => {
    const colors = {
      'SOFT': '#ff0000',
      'MEDIUM': '#ffff00',
      'HARD': '#ffffff',
      'WET': '#00ff00'
    };
    return colors[tyre] || '#999';
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = (seconds % 60).toFixed(1);
    return `${mins}:${secs.padStart(4, '0')}`;
  };

  return (
    <div className="leaderboard">
      <div className="leaderboard-header">
        <h2>Race Leaderboard</h2>
        <div className="race-info">
          <span className="race-time">⏱️ {formatTime(raceTime)}</span>
          <span className="lap-counter">🏁 Lap {Math.max(...cars.map(c => c.laps))} / {totalLaps}</span>
        </div>
      </div>
      
      <div className="leaderboard-table">
        <div className="table-header">
          <span className="col-pos">Pos</span>
          <span className="col-driver">Driver</span>
          <span className="col-laps">Laps</span>
          <span className="col-tyre">Tyre</span>
          <span className="col-wear">Wear</span>
          <span className="col-speed">Speed</span>
          <span className="col-fuel">Fuel</span>
        </div>
        
        {sortedCars.map((car) => (
          <div 
            key={car.name} 
            className={`table-row ${car.on_pit ? 'in-pit' : ''}`}
            style={{ borderLeft: `4px solid ${car.color}` }}
          >
            <span className="col-pos position-badge">{car.position}</span>
            <span className="col-driver">
              <span className="driver-color" style={{ backgroundColor: car.color }}></span>
              {car.name}
            </span>
            <span className="col-laps">{car.laps}</span>
            <span className="col-tyre">
              <span 
                className="tyre-indicator" 
                style={{ backgroundColor: getTyreColor(car.tyre) }}
              ></span>
              {car.tyre}
            </span>
            <span className="col-wear">
              <div className="wear-bar">
                <div 
                  className="wear-fill" 
                  style={{ 
                    width: `${car.wear * 100}%`,
                    backgroundColor: car.wear > 0.7 ? '#ff4444' : car.wear > 0.4 ? '#ffaa00' : '#44ff44'
                  }}
                ></div>
              </div>
              {(car.wear * 100).toFixed(0)}%
            </span>
            <span className="col-speed">{car.speed} km/h</span>
            <span className="col-fuel">
              <div className="fuel-bar">
                <div 
                  className="fuel-fill" 
                  style={{ width: `${car.fuel}%` }}
                ></div>
              </div>
              {car.fuel.toFixed(0)}%
            </span>
          </div>
        ))}
      </div>
      
      {sortedCars.some(car => car.on_pit) && (
        <div className="pit-alert">
          🔧 {sortedCars.filter(car => car.on_pit).map(car => car.name).join(', ')} in PIT
        </div>
      )}
    </div>
  );
};

export default Leaderboard;
