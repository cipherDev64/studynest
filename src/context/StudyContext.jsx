import React, { createContext, useContext, useState, useEffect } from 'react';

const StudyContext = createContext();

export const StudyProvider = ({ children }) => {
    const [currentTheme, setCurrentTheme] = useState('rainy'); // rainy, sunset, cafe, snow
    const [timerState, setTimerState] = useState({
        isActive: false,
        timeLeft: 25 * 60,
        voice: 'pro',
        mode: 'focus' // focus, shortBreak, longBreak
    });

    // Apply theme to body
    useEffect(() => {
        document.body.setAttribute('data-theme', currentTheme);
    }, [currentTheme]);

    // Timer Logic
    useEffect(() => {
        let interval = null;
        if (timerState.isActive && timerState.timeLeft > 0) {
            interval = setInterval(() => {
                setTimerState(prev => ({ ...prev, timeLeft: prev.timeLeft - 1 }));
            }, 1000);
        } else if (timerState.timeLeft === 0) {
            setTimerState(prev => ({ ...prev, isActive: false }));
            // TODO: Play chime
        }
        return () => clearInterval(interval);
    }, [timerState.isActive, timerState.timeLeft]);

    const toggleTimer = () => {
        setTimerState(prev => ({ ...prev, isActive: !prev.isActive }));
    };

    const resetTimer = () => {
        setTimerState(prev => ({ ...prev, isActive: false, timeLeft: 25 * 60 }));
    };

    const setTime = (minutes) => {
        setTimerState(prev => ({ ...prev, isActive: false, timeLeft: minutes * 60 }));
    };

    const switchTheme = (theme) => {
        setCurrentTheme(theme);
    };

    return (
        <StudyContext.Provider value={{
            currentTheme,
            switchTheme,
            timerState,
            setTimerState,
            toggleTimer,
            resetTimer,
            setTime
        }}>
            {children}
        </StudyContext.Provider>
    );
};

export const useStudy = () => useContext(StudyContext);
