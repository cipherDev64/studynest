import React from 'react';
import { useStudy } from '../context/StudyContext';
import { Play, Pause, RotateCcw } from 'lucide-react';

const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
};

const Timer = () => {
    const { timerState, toggleTimer, resetTimer, setTime } = useStudy();
    const { timeLeft, isActive } = timerState;

    // Calculate progress for SVG circle
    // Assuming default max is 60 minutes for calculation base, or dynamic based on start? 
    // For simplicity, let's treat the visual ring as "Full" = current preset?
    // Actually, standard POMODORO is usually fixed. Let's use 60 mins as full circle or relative.
    // Better: relative to the starting time. But we didn't store "startTime".
    // Let's us 60 minutes as the max scale for the ring to visualize 'time passing' generally, 
    // OR just a nice animation. 
    // Let's use a standard percentage: timeLeft / (currentModeMaxTime).
    // I need to know the 'max' time. Just hacking it to 25/45/60 logic or saving 'duration' in state.
    // Let's assume the max is the nearest preset or just 60 mins for now. 
    // Let's update Context later to store 'totalDuration'. 
    // For now: 100% = 60 mins (3600s).

    const total = 3600; // Or dynamic
    const percentage = (timeLeft / total) * 100; // This might be small for 25 mins.
    // Let's compute relative to the current starting block. 
    // I'll add 'initialTime' to context later. For now, visual fix: 
    const radius = 120;
    const circumference = 2 * Math.PI * radius;
    // If we want it to deplete:
    // strokeDashoffset = circumference - (timeLeft / totalDuration) * circumference
    // Let's just animate a gentle pulsar for now and specific progress if I add totalTime.

    // Revised: Just showing the number is most important. Ring can be decorative or static "glowing".
    // User asked for "Subtle ticking animation".
    // Let's make the ring breath.

    return (
        <div className="timer-container">
            <div className="timer-circle">
                <svg width="300" height="300" viewBox="0 0 300 300">
                    {/* Glow Filter */}
                    <defs>
                        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    {/* Background Ring */}
                    <circle
                        cx="150"
                        cy="150"
                        r={radius}
                        fill="none"
                        stroke="var(--glass-border)"
                        strokeWidth="4"
                    />

                    {/* Progress/Breathing Ring */}
                    <circle
                        cx="150"
                        cy="150"
                        r={radius}
                        fill="none"
                        stroke="var(--timer-color)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        style={{
                            filter: 'url(#glow)',
                            opacity: isActive ? 1 : 0.6,
                            transform: 'rotate(-90deg)',
                            transformOrigin: '50% 50%',
                            transition: 'all 1s ease'
                            // TBD: Progress logic or just breathing
                        }}
                        className={isActive ? 'breathing-circle' : ''}
                    />
                </svg>

                <div className="timer-display">
                    <h1 className="time-text">{formatTime(timeLeft)}</h1>
                </div>
            </div>

            <div className="controls">
                <button className="control-btn" onClick={toggleTimer}>
                    {isActive ? <Pause size={32} /> : <Play size={32} />}
                </button>
                <button className="control-btn secondary" onClick={resetTimer}>
                    <RotateCcw size={24} />
                </button>
            </div>

            <div className="presets">
                <button className="preset-btn" onClick={() => setTime(25)}>25</button>
                <button className="preset-btn" onClick={() => setTime(45)}>45</button>
                <button className="preset-btn" onClick={() => setTime(60)}>60</button>
            </div>

            <style jsx>{`
        .timer-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 2rem;
            position: relative;
            z-index: 20;
        }

        .timer-circle {
            position: relative;
            width: 300px;
            height: 300px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .timer-display {
            position: absolute;
            text-align: center;
        }

        .time-text {
            font-size: 4rem;
            font-weight: 300;
            color: var(--text-primary);
            font-variant-numeric: tabular-nums;
            letter-spacing: -2px;
            text-shadow: 0 0 20px var(--timer-color);
        }

        .controls {
            display: flex;
            gap: 1.5rem;
            align-items: center;
        }

        .control-btn {
            background: rgba(255,255,255,0.1);
            border: 1px solid var(--glass-border);
            color: var(--text-primary);
            border-radius: 50%;
            width: 64px;
            height: 64px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .control-btn:hover {
            background: var(--timer-color);
            transform: scale(1.1);
            color: #fff;
            box-shadow: 0 0 15px var(--timer-color);
        }
        
        .control-btn.secondary {
            width: 48px;
            height: 48px;
            opacity: 0.7;
        }

        .presets {
            display: flex;
            gap: 1rem;
            background: var(--glass-bg);
            padding: 8px;
            border-radius: 20px;
            border: 1px solid var(--glass-border);
        }

        .preset-btn {
            background: transparent;
            border: none;
            color: var(--text-secondary);
            font-family: var(--font-main);
            font-weight: 500;
            padding: 8px 16px;
            cursor: pointer;
            border-radius: 12px;
            transition: all 0.2s ease;
        }

        .preset-btn:hover {
            color: var(--text-primary);
            background: rgba(255,255,255,0.05);
        }

        /* Breathing Animation */
        @keyframes breathe {
            0% { stroke-opacity: 0.6; stroke-width: 6; }
            50% { stroke-opacity: 1; stroke-width: 8; }
            100% { stroke-opacity: 0.6; stroke-width: 6; }
        }

        .breathing-circle {
            animation: breathe 4s ease-in-out infinite;
        }
      `}</style>
        </div>
    );
};

export default Timer;
