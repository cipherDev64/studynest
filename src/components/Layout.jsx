import React from 'react';
import WeatherOverlay from './WeatherOverlay';

const Layout = ({ children }) => {
  return (
    <div className="layout-container">
      <div className="noise-overlay" />
      <WeatherOverlay />

      {/* Background Ambience Layer (Optional for later animations) */}
      <div className="ambience-layer" />

      <main className="app-content">
        {children}
      </main>

      <style jsx>{`
        .layout-container {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .app-content {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 1200px;
          height: 100%;
          display: flex;
          flex-direction: column;
          padding: 2rem;
          /* We can adjust layout grid here later */
        }
      `}</style>
    </div>
  );
};

export default Layout;
