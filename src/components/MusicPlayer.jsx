import React, { useState, useRef, useEffect } from 'react';
import { Upload, Play, Pause, Music } from 'lucide-react';

const MusicPlayer = () => {
    const [audioFile, setAudioFile] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(0.5);
    const [fileName, setFileName] = useState('');
    const audioRef = useRef(new Audio());

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const url = URL.createObjectURL(file);
            audioRef.current.src = url;
            audioRef.current.loop = true; // "Sounds should feel looped seamlessly"? No, "Music should layer gently". Usually user music tracks aren't loops, but "This is a personal cocoon". Let's loop it as it's background music.
            setAudioFile(url);
            setFileName(file.name);
            setIsPlaying(false);
        }
    };

    const togglePlay = () => {
        if (!audioFile) return;

        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    useEffect(() => {
        audioRef.current.volume = volume;
    }, [volume]);

    return (
        <div className="music-player glass-panel">
            <h3 className="player-title">My Audio</h3>

            {!audioFile ? (
                <label className="upload-btn btn-soft">
                    <Upload size={18} />
                    <span>Upload Music</span>
                    <input
                        type="file"
                        accept="audio/*"
                        onChange={handleFileUpload}
                        style={{ display: 'none' }}
                    />
                </label>
            ) : (
                <div className="player-controls">
                    <div className="track-info">
                        <Music size={14} />
                        <span className="track-name">{fileName}</span>
                    </div>

                    <div className="controls-row">
                        <button className="icon-btn" onClick={togglePlay}>
                            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                        </button>

                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={volume}
                            onChange={(e) => setVolume(e.target.value)}
                            className="volume-slider mini"
                        />
                    </div>

                    <label className="change-track">
                        Change
                        <input
                            type="file"
                            accept="audio/*"
                            onChange={handleFileUpload}
                            style={{ display: 'none' }}
                        />
                    </label>
                </div>
            )}

            <style jsx>{`
                .music-player {
                    position: absolute;
                    bottom: 2rem;
                    right: 2rem; /* Placing it opposite the sound mixer */
                    width: 200px;
                    padding: 1.5rem;
                    z-index: 50;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 1rem;
                }

                .player-title {
                     font-size: 0.9rem;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    color: var(--text-secondary);
                    margin-bottom: 0.5rem;
                }

                .track-info {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    color: var(--accent-color);
                    font-size: 0.8rem;
                    margin-bottom: 0.5rem;
                    max-width: 100%;
                }
                
                .track-name {
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    max-width: 140px;
                }

                .controls-row {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    width: 100%;
                }

                .player-controls {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    width: 100%;
                }

                .volume-slider.mini {
                    height: 3px;
                }
                
                .change-track {
                    font-size: 0.7rem;
                    color: var(--text-secondary);
                    cursor: pointer;
                    margin-top: 10px;
                    text-decoration: underline;
                }
                
                .change-track:hover {
                    color: var(--text-primary);
                }
            `}</style>
        </div>
    );
};

export default MusicPlayer;
