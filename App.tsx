import React, { useState } from 'react';
import { AppState, ParkingConfig, RateUnit, ParkingSession } from './types';
import { SetupView } from './components/SetupView';
import { TimerView } from './components/TimerView';

// Default configuration
const DEFAULT_CONFIG: ParkingConfig = {
  freeDurationMinutes: 30,
  rateAmount: 5,
  rateUnit: RateUnit.THIRTY_MINUTES
};

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.SETUP);
  const [config, setConfig] = useState<ParkingConfig>(DEFAULT_CONFIG);
  const [session, setSession] = useState<ParkingSession | null>(null);
  const [tempImage, setTempImage] = useState<string | null>(null);

  const handleStartParking = () => {
    setSession({
      startTime: Date.now(),
      locationImage: tempImage
    });
    setAppState(AppState.RUNNING);
  };

  const handleStopParking = () => {
    // Confirmation is handled in TimerView UI now
    setSession(null);
    setAppState(AppState.SETUP);
    // Optional: Clear the temp image if you want a fresh start every time
    // setTempImage(null); 
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex justify-center" style={{paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)'}}>
      <div className="w-full max-w-md bg-slate-900 shadow-2xl min-h-screen relative overflow-hidden">
        
        {/* Decorative Background Gradients */}
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[50%] bg-brand-900/20 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[40%] bg-indigo-900/20 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative z-10 h-full">
          {appState === AppState.SETUP && (
            <SetupView 
              config={config} 
              onConfigChange={setConfig}
              locationImage={tempImage}
              onImageChange={setTempImage}
              onStart={handleStartParking}
            />
          )}

          {appState === AppState.RUNNING && session && (
            <TimerView 
              config={config}
              session={session}
              onStop={handleStopParking}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default App;