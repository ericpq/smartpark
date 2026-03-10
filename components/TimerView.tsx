import React, { useEffect, useState } from 'react';
import { ParkingConfig, ParkingSession } from '../types';
import { Button } from './ui/Button';
import { StopCircle, MapPin, ChevronUp, AlertTriangle, Wallet, AlertCircle } from 'lucide-react';

interface TimerViewProps {
  config: ParkingConfig;
  session: ParkingSession;
  onStop: () => void;
}

export const TimerView: React.FC<TimerViewProps> = ({ config, session, onStop }) => {
  const [now, setNow] = useState(Date.now());
  const [showImage, setShowImage] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const elapsedMs = now - session.startTime;
  const freeMs = config.freeDurationMinutes * 60 * 1000;
  const remainingFreeMs = freeMs - elapsedMs;
  const isFree = remainingFreeMs > 0;
  
  // Warning state: Less than 5 minutes remaining in free time
  const isWarning = isFree && remainingFreeMs <= (5 * 60 * 1000);

  // Calculate Fee
  const calculateFee = () => {
    if (elapsedMs <= freeMs) return 0;
    const paidMs = elapsedMs - freeMs;
    const paidMinutes = paidMs / (1000 * 60);
    const units = Math.ceil(paidMinutes / config.rateUnit);
    return units * config.rateAmount;
  };

  const currentFee = calculateFee();

  // Dynamic Styles based on state
  const getTheme = () => {
    if (!isFree) return {
      bg: 'bg-rose-600',
      text: 'text-white',
      accent: 'bg-rose-700',
      ring: 'ring-rose-400/50',
      status: '计费中'
    };
    if (isWarning) return {
      bg: 'bg-amber-500',
      text: 'text-white',
      accent: 'bg-amber-600',
      ring: 'ring-amber-300/50',
      status: '免费即将结束'
    };
    return {
      bg: 'bg-emerald-500',
      text: 'text-white',
      accent: 'bg-emerald-600',
      ring: 'ring-emerald-300/50',
      status: '免费停车中'
    };
  };

  const theme = getTheme();

  // Formatting Time
  const formatTime = (ms: number) => {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return {
      h: h.toString().padStart(2, '0'),
      m: m.toString().padStart(2, '0'),
      s: s.toString().padStart(2, '0')
    };
  };

  // Time to display (Countdown if free, Count up if paid)
  const displayMs = isFree ? remainingFreeMs : (elapsedMs - freeMs);
  const timeObj = formatTime(displayMs);

  return (
    <div className={`min-h-screen relative transition-colors duration-700 ease-in-out flex flex-col ${theme.bg}`}>
      
      {/* Header Info */}
      <div className="p-6 pt-8 flex justify-between items-start shrink-0">
        <div className="bg-black/20 backdrop-blur-md rounded-lg px-3 py-1 text-sm font-medium text-white/90 inline-flex items-center gap-2">
          {isWarning && <AlertTriangle className="w-4 h-4 animate-pulse" />}
          {theme.status}
        </div>
        <div className="text-right text-white/80 text-sm">
          <p>开始时间: {new Date(session.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
        </div>
      </div>

      {/* Main Timer Display */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 min-h-[400px]">
        <div className={`relative mb-8 p-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl ring-8 ${theme.ring}`}>
          <div className="text-center">
             <div className="text-7xl font-bold font-mono tracking-wider text-white drop-shadow-lg tabular-nums">
              {timeObj.h}:{timeObj.m}<span className="text-4xl opacity-80">:{timeObj.s}</span>
             </div>
             <p className="text-white/80 mt-2 font-medium uppercase tracking-widest text-sm">
               {isFree ? '剩余免费时长' : '已产生计费时长'}
             </p>
          </div>
        </div>

        {/* Fee Display */}
        <div className="bg-black/20 backdrop-blur-md rounded-2xl p-6 w-full max-w-xs mx-auto border border-white/10">
          <div className="flex justify-between items-center mb-2">
             <span className="text-white/70 text-sm flex items-center gap-2">
               <Wallet className="w-4 h-4"/> 当前费用
             </span>
             <span className="text-xs text-white/50 bg-white/10 px-2 py-0.5 rounded">
               {config.rateAmount}元 / {config.rateUnit}分
             </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-white">¥</span>
            <span className="text-5xl font-bold text-white tracking-tight">{currentFee.toFixed(1)}</span>
          </div>
        </div>
      </div>

      {/* Location Drawer */}
      <div 
        className={`bg-slate-900 rounded-t-3xl shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.5)] transition-all duration-500 ease-in-out overflow-hidden flex flex-col shrink-0 z-10
        ${showImage ? 'h-[70vh]' : 'h-52'}
        `}
      >
        <div 
          className="p-3 flex justify-center cursor-pointer hover:bg-white/5 shrink-0"
          onClick={() => setShowImage(!showImage)}
        >
          <div className="w-12 h-1.5 bg-slate-600 rounded-full" />
        </div>

        <div className="px-6 pb-8 h-full flex flex-col">
          
          {/* Action Button - Always visible at top of drawer content */}
          <div className="mb-6 shrink-0 pt-2">
            <Button 
              onClick={(e) => {
                e.stopPropagation();
                setShowConfirm(true);
              }}
              variant="danger"
              fullWidth 
              className="shadow-lg border-rose-500/30 font-bold"
            >
              <StopCircle className="w-5 h-5" /> 结束停车 (重置)
            </Button>
          </div>

          <div className="flex justify-between items-center mb-3 shrink-0 cursor-pointer" onClick={() => setShowImage(!showImage)}>
             <span className="flex items-center gap-2 text-white/90 font-semibold">
               <MapPin className="w-5 h-5 text-brand-400" />
               停车位置照片
             </span>
             <ChevronUp className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${showImage ? 'rotate-180' : ''}`}/>
          </div>

          <div 
            className="flex-1 bg-slate-800 rounded-xl overflow-hidden relative border border-slate-700 min-h-0 group"
            onClick={() => !showImage && setShowImage(true)}
          >
            {session.locationImage ? (
              <img 
                src={session.locationImage} 
                alt="Parking Spot" 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-slate-500 flex-col gap-2">
                <MapPin className="w-8 h-8 opacity-50"/>
                <span className="text-sm">未拍摄照片</span>
              </div>
            )}
            
            {!showImage && (
               <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            )}
          </div>
          
          <div className="h-4 shrink-0" />
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 w-full max-w-sm shadow-2xl transform transition-all scale-100 animate-in zoom-in-95 duration-200">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-12 h-12 rounded-full bg-rose-500/20 flex items-center justify-center mb-4 text-rose-500">
                <AlertCircle className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">确定结束停车？</h3>
              <p className="text-slate-400 text-sm">
                计时将停止，并且当前数据（包括停车照片）将被重置。
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant="secondary" 
                onClick={() => setShowConfirm(false)}
                fullWidth
              >
                取消
              </Button>
              <Button 
                variant="danger" 
                onClick={onStop} 
                fullWidth
              >
                确定重置
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};