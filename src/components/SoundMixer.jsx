import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
// import rainSound from '../assets/sounds/rain.mp3'; // Placeholder imports
// import fireSound from '../assets/sounds/fire.mp3';
// import cafeSound from '../assets/sounds/cafe.mp3';
// import windSound from '../assets/sounds/wind.mp3';

// For this MVP, we will assume files exist or fail gracefully.
// I will use some Public Domain placeholders if possible, or just setup the UI.

const tracks = [
    { id: 'rain', name: 'Rain', icon: '🌧️' },
    { id: 'fire', name: 'Fire', icon: '🔥' },
    { id: 'cafe', name: 'Cafe', icon: '☕' },
    { id: 'wind', name: 'Wind', icon: '🍃' },
];

const SoundMixer = () => {
    const [volumes, setVolumes] = useState({
        rain: 0,
        fire: 0,
        cafe: 0,
        wind: 0
    });

    // Audio refs
    const audioRefs = useRef({});

    useEffect(() => {
        // Initialize Audio objects
        tracks.forEach(track => {
            // In a real app, strict paths or imports.
            // Using a public placeholder for testing might be good, or local.
            // audioRefs.current[track.id] = new Audio(`/sounds/${track.id}.mp3`);

            // To prevent crashes without files, we'll verify.
            // For now, let's assume they are in public/sounds/
            const audio = new Audio();
            audio.src = `/sounds/${track.id}.mp3`;
            audio.loop = true;
            audioRefs.current[track.id] = audio;
        });

        return () => {
            Object.values(audioRefs.current).forEach(audio => {
                audio.pause();
                audio.src = "";
            });
        };
    }, []);

    const handleVolumeChange = (id, val) => {
        const newVol = parseFloat(val);
        setVolumes(prev => ({ ...prev, [id]: newVol }));

        const audio = audioRefs.current[id];
        if (audio) {
            if (newVol > 0 && audio.paused) {
                audio.play().catch(e => console.log("Audio play failed (interaction needed):", e));
            } else if (newVol === 0 && !audio.paused) {
                audio.pause();
            }
            audio.volume = newVol;
        }
    };

    return (
        <div className="sound-mixer glass-panel">
            <h3 className="mixer-title">Ambience</h3>

            <div className="sliders">
                {tracks.map(track => (
                    <div key={track.id} className="slider-row">
                        <span className="track-icon">{track.icon}</span>
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={volumes[track.id]}
                            onChange={(e) => handleVolumeChange(track.id, e.target.value)}
                            className="volume-slider"
                        />
                    </div>
                ))}
            </div>

            <style jsx>{`
                .sound-mixer {
                    position: absolute;
                    bottom: 2rem;
                    right: 2rem; /* Changed to right corner? User said "Bottom or side panel" */
                    /* Let's put it on the left bottom to balance RoomSelector (top right) */
                    left: 2rem;
                    right: auto;
                    padding: 1.5rem;
                    width: 200px;
                    z-index: 50;
                }

                .mixer-title {
                    font-size: 0.9rem;
                    text-transform: uppercase;
                    letter-spacing: 2px;
                    color: var(--text-secondary);
                    margin-bottom: 1rem;
                    text-align: center;
                }

                .sliders {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }

                .slider-row {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                
                .track-icon {
                    font-size: 1.2rem;
                    width: 24px;
                    text-align: center;
                }

                .volume-slider {
                    -webkit-appearance: none;
                    width: 100%;
                    height: 4px;
                    border-radius: 2px;
                    background: rgba(255,255,255,0.2);
                    outline: none;
                }

                .volume-slider::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    background: var(--text-primary);
                    cursor: pointer;
                    transition: transform 0.1s;
                }
                 .volume-slider::-webkit-slider-thumb:hover {
                    transform: scale(1.2);
                 }
            `}</style>
        </div>
    );
};

export default SoundMixer;
