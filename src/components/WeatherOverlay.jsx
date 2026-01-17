import React from 'react';
import { useStudy } from '../context/StudyContext';

const WeatherOverlay = () => {
    const { currentTheme } = useStudy();

    if (currentTheme !== 'rainy' && currentTheme !== 'snow') return null;

    // We can generate raindrops/snowflakes
    // For performance and simplicity, consistent numbers.
    const drops = new Array(50).fill(0);

    return (
        <div className="weather-container">
            {currentTheme === 'rainy' && (
                <div className="rain">
                    {drops.map((_, i) => (
                        <div key={i} className="drop" style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random()}s`,
                            animationDuration: `${0.5 + Math.random()}s`
                        }} />
                    ))}
                </div>
            )}

            {currentTheme === 'snow' && (
                <div className="snow">
                    {drops.map((_, i) => (
                        <div key={i} className="flake" style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${3 + Math.random() * 5}s`,
                            opacity: Math.random()
                        }}>•</div>
                    ))}
                </div>
            )}

            <style jsx>{`
                .weather-container {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    pointer-events: none;
                    z-index: 5; /* Below UI, above bg */
                    overflow: hidden;
                }

                /* Rain */
                .rain {
                    width: 100%;
                    height: 100%;
                }
                .drop {
                    position: absolute;
                    top: -20px;
                    width: 1px;
                    height: 15px;
                    background: rgba(255, 255, 255, 0.4);
                    animation: fall linear infinite;
                }
                @keyframes fall {
                    to { transform: translateY(110vh); }
                }

                /* Snow */
                .snow {
                     width: 100%;
                     height: 100%;
                }
                .flake {
                    position: absolute;
                    top: -20px;
                    color: white;
                    font-size: 1.2rem;
                    animation: snowFall linear infinite;
                }
                @keyframes snowFall {
                    to { 
                        transform: translateY(110vh) translateX(20px); 
                    }
                }
            `}</style>
        </div>
    );
};

export default WeatherOverlay;
