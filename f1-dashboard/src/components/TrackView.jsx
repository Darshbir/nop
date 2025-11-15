import React, { useRef, useEffect } from 'react';
import './TrackView.css';

const TrackView = ({ trackData, cars }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!trackData || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.fillStyle = '#0a0e27';
    ctx.fillRect(0, 0, width, height);

    // Calculate bounds and scale
    const points = trackData.points;
    const xs = points.map(p => p[0]);
    const ys = points.map(p => p[1]);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);

    const padding = 60;
    const scaleX = (width - 2 * padding) / (maxX - minX);
    const scaleY = (height - 2 * padding) / (maxY - minY);
    const scale = Math.min(scaleX, scaleY);

    const offsetX = (width - (maxX - minX) * scale) / 2 - minX * scale;
    const offsetY = (height - (maxY - minY) * scale) / 2 - minY * scale;

    const transform = (x, y) => {
      return [x * scale + offsetX, y * scale + offsetY];
    };

    // Draw track
    ctx.strokeStyle = '#2a3f5f';
    ctx.lineWidth = 40;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    points.forEach((p, i) => {
      const [x, y] = transform(p[0], p[1]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.stroke();

    // Draw track centerline
    ctx.strokeStyle = '#4a6fa5';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    points.forEach((p, i) => {
      const [x, y] = transform(p[0], p[1]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw start/finish line
    if (points.length > 0) {
      const [x1, y1] = transform(points[0][0], points[0][1]);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x1 - 15, y1);
      ctx.lineTo(x1 + 15, y1);
      ctx.stroke();
    }

    // Draw cars
    if (cars && cars.length > 0) {
      cars.forEach(car => {
        const [x, y] = transform(car.x, car.y);
        
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(car.angle);

        // Car body (triangle/arrow shape)
        const size = car.on_pit ? 8 : 12;
        ctx.fillStyle = car.color;
        ctx.beginPath();
        ctx.moveTo(size, 0);
        ctx.lineTo(-size/2, -size/2);
        ctx.lineTo(-size/2, size/2);
        ctx.closePath();
        ctx.fill();

        // White outline
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.restore();

        // Position label
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`P${car.position}`, x, y - 18);
      });
    }

  }, [trackData, cars]);

  return (
    <div className="track-view">
      <canvas 
        ref={canvasRef} 
        width={1200} 
        height={800}
        style={{ width: '100%', height: 'auto' }}
      />
    </div>
  );
};

export default TrackView;
