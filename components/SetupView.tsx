import React, { useRef, useState } from 'react';
import { Camera, ParkingSquare, Clock, Coins, Upload } from 'lucide-react';
import { ParkingConfig, RateUnit } from '../types';
import { Button } from './ui/Button';

interface SetupViewProps {
  config: ParkingConfig;
  onConfigChange: (config: ParkingConfig) => void;
  locationImage: string | null;
  onImageChange: (image: string | null) => void;
  onStart: () => void;
}

export const SetupView: React.FC<SetupViewProps> = ({
  config,
  onConfigChange,
  locationImage,
  onImageChange,
  onStart
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      onImageChange(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="flex flex-col gap-6 p-6 pb-24 animate-fade-in">
      <div className="text-center mb-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-900/50 mb-4 ring-2 ring-brand-500/30">
          <ParkingSquare className="w-8 h-8 text-brand-400" />
        </div>
        <h1 className="text-2xl font-bold text-white">停车设置</h1>
        <p className="text-slate-400 text-sm mt-1">请设置费率规则并记录位置</p>
      </div>

      {/* Rules Card */}
      <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700/50 backdrop-blur-sm">
        <h2 className="flex items-center gap-2 text-brand-200 font-semibold mb-4">
          <Coins className="w-5 h-5" /> 计费规则
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-2">免费时长 (分钟)</label>
            <input
              type="number"
              min="0"
              value={config.freeDurationMinutes}
              onChange={(e) => onConfigChange({ ...config, freeDurationMinutes: parseInt(e.target.value) || 0 })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-400 mb-2">费率金额 (元)</label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-slate-500">¥</span>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={config.rateAmount}
                  onChange={(e) => onConfigChange({ ...config, rateAmount: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 pl-8 text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2">计费单位</label>
              <select
                value={config.rateUnit}
                onChange={(e) => onConfigChange({ ...config, rateUnit: parseInt(e.target.value) })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition-all appearance-none"
              >
                <option value={RateUnit.THIRTY_MINUTES}>每 30 分钟</option>
                <option value={RateUnit.SIXTY_MINUTES}>每 1 小时</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Photo Card */}
      <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700/50 backdrop-blur-sm">
        <h2 className="flex items-center gap-2 text-brand-200 font-semibold mb-4">
          <Camera className="w-5 h-5" /> 记录位置
        </h2>
        
        <div 
          className={`relative border-2 border-dashed rounded-xl transition-all h-48 flex flex-col items-center justify-center overflow-hidden cursor-pointer
            ${dragActive ? 'border-brand-500 bg-brand-500/10' : 'border-slate-600 hover:border-slate-500 bg-slate-900/50'}
          `}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          {locationImage ? (
            <>
              <img src={locationImage} alt="Parking Location" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                 <p className="text-white font-medium flex items-center gap-2"><Upload className="w-4 h-4"/> 重新上传</p>
              </div>
            </>
          ) : (
            <div className="text-center p-4">
              <Camera className="w-10 h-10 text-slate-500 mx-auto mb-2" />
              <p className="text-slate-400 text-sm">点击拍照或上传图片</p>
              <p className="text-slate-600 text-xs mt-1">支持拖拽上传</p>
            </div>
          )}
          <input 
            ref={fileInputRef}
            type="file" 
            accept="image/*" 
            className="hidden" 
            onChange={handleFileChange}
            capture="environment"
          />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-slate-900/90 backdrop-blur-md border-t border-slate-800">
        <div className="max-w-md mx-auto">
          <Button fullWidth onClick={onStart} className="text-lg shadow-brand-500/20">
            <Clock className="w-5 h-5" /> 开始停车
          </Button>
        </div>
      </div>
    </div>
  );
};