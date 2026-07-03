import React, { useEffect, useState } from 'react';
import './SnowEffect.css';

export default function SnowEffect() {
  const [flakes, setFlakes] = useState([]);

  useEffect(() => {
    const arr = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 5,
      size: 2 + Math.random() * 4
    }));
    setFlakes(arr);
  }, []);

  return (
    <div className="snow-container">
      {flakes.map(f => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            animationDelay: `${f.delay}s`,
            animationDuration: `${f.duration}s`,
            width: `${f.size}px`,
            height: `${f.size}px`
          }}
        >
          *
        </span>
      ))}
    </div>
  );
}