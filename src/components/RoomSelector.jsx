import React from 'react';
import { useStudy } from '../context/StudyContext';
import { CloudRain, Sun, Coffee, Snowflake } from 'lucide-react';

const rooms = [
    { id: 'rainy', name: 'Rainy Night', icon: CloudRain },
    { id: 'sunset', name: 'Warm Sunset', icon: Sun },
    { id: 'cafe', name: 'Cozy Cafe', icon: Coffee },
    { id: 'snow', name: 'Minimal Snowy', icon: Snowflake },
];

const RoomSelector = () => {
    const { currentTheme, switchTheme } = useStudy();

    return (
        <div className="room-selector glass-panel">
            {rooms.map((room) => (
                <button
                    key={room.id}
                    className={`room-btn ${currentTheme === room.id ? 'active' : ''}`}
                    onClick={() => switchTheme(room.id)}
                    title={room.name}
                >
                    <room.icon size={20} />
                </button>
            ))}

            <style jsx>{`
        .room-selector {
          position: absolute;
          top: 2rem;
          right: 2rem;
          display: flex;
          gap: 0.5rem;
          padding: 0.5rem;
          z-index: 50;
        }

        .room-btn {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          padding: 10px;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .room-btn:hover {
          color: var(--text-primary);
          background: var(--btn-hover);
        }

        .room-btn.active {
          color: var(--accent-color);
          background: var(--btn-hover);
          box-shadow: 0 0 10px rgba(0,0,0,0.05);
        }
      `}</style>
        </div>
    );
};

export default RoomSelector;
