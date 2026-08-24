import React, { useState, useEffect } from 'react';
import { Activity, Server, Cpu, HardDrive, Wifi, RefreshCw, AlertTriangle, CheckCircle2, Play, Pause } from 'lucide-react';

export const CloudPulseSimulator: React.FC = () => {
  const [isRunning, setIsRunning] = useState(true);
  const [scrapeInterval, setScrapeInterval] = useState(2);
  const [cpuUsage, setCpuUsage] = useState(38);
  const [memUsage, setMemUsage] = useState(62);
  const [networkIn, setNetworkIn] = useState(420);
  const [diskIops, setDiskIops] = useState(140);
  const [anomalyMode, setAnomalyMode] = useState(false);
  const [history, setHistory] = useState<number[]>([35, 40, 38, 42, 36, 45, 39, 41, 38]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      if (anomalyMode) {
        setCpuUsage(prev => Math.min(96, Math.max(82, prev + (Math.random() * 8 - 3))));
        setMemUsage(prev => Math.min(94, Math.max(85, prev + (Math.random() * 4 - 1))));
        setNetworkIn(prev => Math.floor(1800 + Math.random() * 400));
        setDiskIops(prev => Math.floor(620 + Math.random() * 120));
      } else {
        setCpuUsage(prev => {
          const next = Math.min(70, Math.max(20, Math.floor(prev + (Math.random() * 12 - 6))));
          setHistory(h => [...h.slice(-15), next]);
          return next;
        });
        setMemUsage(prev => Math.min(78, Math.max(45, Math.floor(prev + (Math.random() * 4 - 2)))));
        setNetworkIn(prev => Math.floor(350 + Math.random() * 200));
        setDiskIops(prev => Math.floor(110 + Math.random() * 50));
      }
    }, scrapeInterval * 1000);

    return () => clearInterval(interval);
  }, [isRunning, scrapeInterval, anomalyMode]);

  return (
    <div id="cloudpulse-simulator-container" className="bg-slate-900/90 border border-slate-700/70 rounded-xl p-5 text-slate-100 shadow-2xl backdrop-blur-md">
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm tracking-wide text-slate-100">Grafana Telemetry Stream</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Live Node Exporter
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">cluster: aws-ec2-prod-01 | prometheus-v2.48.0</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="toggle-anomaly-btn"
            onClick={() => setAnomalyMode(!anomalyMode)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
              anomalyMode
                ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            {anomalyMode ? 'Anomaly Mode ON' : 'Inject Load Spike'}
          </button>
          
          <button
            id="toggle-stream-btn"
            onClick={() => setIsRunning(!isRunning)}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
            title={isRunning ? "Pause Stream" : "Resume Stream"}
          >
            {isRunning ? <Pause className="w-4 h-4 text-amber-400" /> : <Play className="w-4 h-4 text-emerald-400" />}
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
        {/* CPU */}
        <div className={`p-3 rounded-lg border transition-all ${
          cpuUsage > 80 
            ? 'bg-rose-950/40 border-rose-500/50 text-rose-200' 
            : 'bg-slate-800/60 border-slate-700/50 text-slate-200'
        }`}>
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="flex items-center gap-1"><Cpu className="w-3.5 h-3.5 text-indigo-400" /> CPU Load</span>
            <span className="font-mono">{cpuUsage}%</span>
          </div>
          <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ${cpuUsage > 80 ? 'bg-rose-500' : 'bg-indigo-500'}`}
              style={{ width: `${cpuUsage}%` }}
            ></div>
          </div>
          <div className="mt-2 text-[11px] font-mono text-slate-400">8 Cores active</div>
        </div>

        {/* Memory */}
        <div className="p-3 rounded-lg bg-slate-800/60 border border-slate-700/50">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="flex items-center gap-1"><HardDrive className="w-3.5 h-3.5 text-cyan-400" /> Memory</span>
            <span className="font-mono">{memUsage}%</span>
          </div>
          <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-cyan-500 transition-all duration-500"
              style={{ width: `${memUsage}%` }}
            ></div>
          </div>
          <div className="mt-2 text-[11px] font-mono text-slate-400">9.9 GB / 16 GB</div>
        </div>

        {/* Network */}
        <div className="p-3 rounded-lg bg-slate-800/60 border border-slate-700/50">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="flex items-center gap-1"><Wifi className="w-3.5 h-3.5 text-emerald-400" /> Net I/O</span>
            <span className="font-mono">{networkIn} KB/s</span>
          </div>
          <div className="text-sm font-semibold text-emerald-400 font-mono mt-1">
            {networkIn} <span className="text-xs text-slate-400 font-normal">KB/s recv</span>
          </div>
          <div className="text-[11px] font-mono text-slate-400">eth0 • duplex</div>
        </div>

        {/* Disk IOPS */}
        <div className="p-3 rounded-lg bg-slate-800/60 border border-slate-700/50">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="flex items-center gap-1"><Server className="w-3.5 h-3.5 text-amber-400" /> Disk IOPS</span>
            <span className="font-mono">{diskIops}</span>
          </div>
          <div className="text-sm font-semibold text-amber-400 font-mono mt-1">
            {diskIops} <span className="text-xs text-slate-400 font-normal">IOPS</span>
          </div>
          <div className="text-[11px] font-mono text-slate-400">NVMe gp3 volume</div>
        </div>
      </div>

      {/* Sparkline CPU History */}
      <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800 mb-3">
        <div className="flex justify-between items-center text-xs mb-2">
          <span className="text-slate-400 font-mono">PromQL: rate(node_cpu_seconds_total&#123;mode="idle"&#125;[1m])</span>
          <span className="text-xs text-indigo-400 font-mono">Scrape: {scrapeInterval}s</span>
        </div>
        <div className="h-16 flex items-end gap-1.5 pt-2">
          {history.map((val, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1">
              <div 
                className={`w-full rounded-t transition-all duration-300 ${
                  val > 80 ? 'bg-rose-500' : 'bg-indigo-500/80 hover:bg-indigo-400'
                }`}
                style={{ height: `${Math.max(10, (val / 100) * 56)}px` }}
              ></div>
            </div>
          ))}
        </div>
      </div>

      {/* Containerized Service Status List */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
        {[
          { name: 'prometheus', port: ':9090', status: 'Healthy' },
          { name: 'grafana', port: ':3000', status: 'Healthy' },
          { name: 'node-exporter', port: ':9100', status: 'Healthy' },
          { name: 'alertmanager', port: ':9093', status: anomalyMode ? 'Alert Firing' : 'Healthy' }
        ].map((svc, i) => (
          <div key={i} className="flex items-center justify-between p-2 rounded bg-slate-800/40 border border-slate-700/40">
            <span className="text-slate-300 truncate">{svc.name}</span>
            <span className={`inline-flex items-center gap-1 text-[11px] ${
              svc.status === 'Healthy' ? 'text-emerald-400' : 'text-rose-400 animate-pulse'
            }`}>
              {svc.status === 'Healthy' ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
              {svc.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
