import React from 'react';
import { StudyProvider } from './context/StudyContext';
import Layout from './components/Layout';
import RoomSelector from './components/RoomSelector';
import Timer from './components/Timer';
import SoundMixer from './components/SoundMixer';
import MusicPlayer from './components/MusicPlayer';

function App() {
  return (
    <StudyProvider>
      <Layout>
        <RoomSelector />
        <SoundMixer />
        <MusicPlayer />

        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Timer />
        </div>
      </Layout>
    </StudyProvider>
  );
}

export default App;
