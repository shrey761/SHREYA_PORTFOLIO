import React, { useState, useEffect } from 'react';
import { Cpu, Zap, Activity, TrendingUp, Radio, Sliders, AlertCircle, Clock } from 'lucide-react';

export const VoltixSimulator: React.FC = () => {
  const [voltage, setVoltage] = useState(231.2);
  const [current, setCurrent] = useState(4.65);
  const [power, setPower] = useState(1.05); // kW
  const [energy, setEnergy] = useState(18.42); // kWh
  const [powerFactor, setPowerFactor] = useState(0.98);
  const [applianceMode, setApplianceMode] = useState<'normal' | 'hvac' | 'peak'>('normal');

  useEffect(() => {
    const interval = setInterval(() => {
      let baseV = 230 + (Math.random() * 3 - 1.5);
      let baseA = 4.5;

      if (applianceMode === 'hvac') {
        baseA = 9.8 + (Math.random() * 1.5 - 0.7);
      } else if (applianceMode === 'peak') {
        baseA = 14.2 + (Math.random() * 2 - 1);
      } else {
        baseA = 3.8 + (Math.random() * 1.2 - 0.6);
      }

      const activeKw = ((baseV * baseA * powerFactor) / 1000);
      setVoltage(Number(baseV.toFixed(1)));
      setCurrent(Number(baseA.toFixed(2)));
      setPower(Number(activeKw.toFixed(2)));
      setEnergy(prev => Number((prev + 0.002).toFixed(3)));
    }, 1500);

    return () => clearInterval(interval);
  }, [applianceMode, powerFactor]);

  return (
    <div id="voltix-simulator-container" className="bg-slate-900/90 border border-slate-700/70 rounded-xl p-5 text-slate-100 shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm tracking-wide text-slate-100">ESP32 + PZEM-004T Telemetry & ML Forecast</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono">
                Status: Ongoing R&D
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">UART baud: 9600 • Random Forest time-based load predictor</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Load Simulation:</span>
          <div className="inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800">
            <button
              id="mode-normal-btn"
              onClick={() => setApplianceMode('normal')}
              className={`px-2.5 py-1 text-xs rounded font-medium transition ${
                applianceMode === 'normal' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Base Load
            </button>
            <button
              id="mode-hvac-btn"
              onClick={() => setApplianceMode('hvac')}
              className={`px-2.5 py-1 text-xs rounded font-medium transition ${
                applianceMode === 'hvac' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              + HVAC
            </button>
            <button
              id="mode-peak-btn"
              onClick={() => setApplianceMode('peak')}
              className={`px-2.5 py-1 text-xs rounded font-medium transition ${
                applianceMode === 'peak' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Peak Surge
            </button>
          </div>
        </div>
      </div>

      {/* Sensor Live Readouts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
        {/* Voltage */}
        <div className="p-3 rounded-lg bg-slate-800/60 border border-slate-700/50">
          <div className="text-[11px] text-slate-400 font-mono uppercase">Grid Voltage</div>
          <div className="text-xl font-bold font-mono text-cyan-400 mt-1">{voltage} V</div>
          <div className="text-[10px] text-slate-400">50.0 Hz Nominal</div>
        </div>

        {/* Current */}
        <div className="p-3 rounded-lg bg-slate-800/60 border border-slate-700/50">
          <div className="text-[11px] text-slate-400 font-mono uppercase">Load Current</div>
          <div className="text-xl font-bold font-mono text-emerald-400 mt-1">{current} A</div>
          <div className="text-[10px] text-slate-400">PZEM-004T CT Coil</div>
        </div>

        {/* Active Power */}
        <div className="p-3 rounded-lg bg-slate-800/60 border border-slate-700/50">
          <div className="text-[11px] text-slate-400 font-mono uppercase">Active Power</div>
          <div className="text-xl font-bold font-mono text-amber-400 mt-1">{power} kW</div>
          <div className="text-[10px] text-slate-400">PF: {powerFactor}</div>
        </div>

        {/* Total Energy */}
        <div className="p-3 rounded-lg bg-slate-800/60 border border-slate-700/50">
          <div className="text-[11px] text-slate-400 font-mono uppercase">Cumulative Energy</div>
          <div className="text-xl font-bold font-mono text-indigo-400 mt-1">{energy} kWh</div>
          <div className="text-[10px] text-slate-400">Firebase Realtime Sync</div>
        </div>
      </div>

      {/* ML Forecast Breakdown */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            Random Forest 4-Hour Load Forecast
          </span>
          <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
            <Clock className="w-3 h-3 text-indigo-400" /> Next predicted spike: 19:30 - 21:00
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2 text-center text-xs font-mono my-3">
          <div className="p-2 rounded bg-slate-900 border border-slate-800">
            <div className="text-[10px] text-slate-400">18:00 (Now)</div>
            <div className="font-semibold text-emerald-400 mt-0.5">{power} kW</div>
          </div>
          <div className="p-2 rounded bg-slate-900 border border-slate-800">
            <div className="text-[10px] text-slate-400">19:00 (+1h)</div>
            <div className="font-semibold text-amber-400 mt-0.5">1.85 kW</div>
          </div>
          <div className="p-2 rounded bg-slate-900 border border-slate-800">
            <div className="text-[10px] text-slate-400">20:00 (Peak)</div>
            <div className="font-semibold text-rose-400 mt-0.5">2.94 kW</div>
          </div>
          <div className="p-2 rounded bg-slate-900 border border-slate-800">
            <div className="text-[10px] text-slate-400">21:00 (+3h)</div>
            <div className="font-semibold text-indigo-400 mt-0.5">1.40 kW</div>
          </div>
        </div>

        <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-800/30 text-xs text-emerald-300 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
          <span>
            <strong>Optimization Recommendation:</strong> Shift heavy cyclic heating / laundry loads forward to 18:30 to avoid 20:00 peak tariff bracket and flatten household power curve.
          </span>
        </div>
      </div>
    </div>
  );
};
