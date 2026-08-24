import React, { useState } from 'react';
import { Heart, Package, ShieldCheck, MapPin, CheckCircle2, Clock, Plus, Smartphone, RefreshCw } from 'lucide-react';

interface MedItem {
  id: string;
  name: string;
  category: string;
  expiry: string;
  quantity: string;
  donorLocation: string;
  status: 'Available' | 'Reserved' | 'Redistributed';
  verified: boolean;
}

export const HealthBridgeSimulator: React.FC = () => {
  const [items, setItems] = useState<MedItem[]>([
    {
      id: 'med-1',
      name: 'Insulin Glargine (100 IU/ml)',
      category: 'Diabetes / Cold Chain',
      expiry: 'Nov 2026',
      quantity: '3 Unopened Pens',
      donorLocation: 'Mangalore Central',
      status: 'Available',
      verified: true
    },
    {
      id: 'med-2',
      name: 'Lightweight Wheelchair (Foldable)',
      category: 'Medical Equipment',
      expiry: 'N/A (Sterilized)',
      quantity: '1 Unit',
      donorLocation: 'Kadri, Mangalore',
      status: 'Available',
      verified: true
    },
    {
      id: 'med-3',
      name: 'Augmentin 625mg (Amoxicillin)',
      category: 'Antibiotic Tablets',
      expiry: 'Aug 2027',
      quantity: '2 Strips (20 tabs)',
      donorLocation: 'Surathkal',
      status: 'Available',
      verified: true
    }
  ]);

  const [activeTab, setActiveTab] = useState<'available' | 'donated'>('available');
  const [justRequested, setJustRequested] = useState<string | null>(null);

  const handleRequest = (id: string) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, status: 'Reserved' };
      }
      return item;
    }));
    setJustRequested(id);
    setTimeout(() => setJustRequested(null), 3000);
  };

  return (
    <div id="healthbridge-simulator-container" className="bg-slate-900/90 border border-slate-700/70 rounded-xl p-5 text-slate-100 shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <Heart className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm tracking-wide text-slate-100">Flutter & Firebase Mobile Simulator</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                Firestore: Real-time Sync
              </span>
            </div>
            <p className="text-xs text-slate-400">Redistributing certified unused medicines & assistive gear</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 px-2.5 py-1 rounded border border-emerald-800/40">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Cloud Firestore: Connected
        </div>
      </div>

      {/* Simulator Device Frame */}
      <div className="my-4 max-w-md mx-auto bg-slate-950 border-2 border-slate-800 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-300 font-semibold">
            <Smartphone className="w-4 h-4 text-cyan-400" />
            HealthBridge Mobile Client
          </div>
          <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
            v1.2.0-flutter
          </span>
        </div>

        {/* Listings Feed */}
        <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
          {items.map((item) => (
            <div
              key={item.id}
              className={`p-3 rounded-xl border transition-all ${
                item.status === 'Reserved'
                  ? 'bg-slate-900/50 border-slate-800 opacity-70'
                  : 'bg-slate-900 border-slate-800 hover:border-cyan-500/40'
              }`}
            >
              <div className="flex justify-between items-start gap-2">
                <div>
                  <h4 className="font-semibold text-xs text-slate-100 flex items-center gap-1.5">
                    {item.name}
                    {item.verified && (
                      <span title="Verified Prescription & Sealed Batch">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      </span>
                    )}
                  </h4>
                  <span className="text-[11px] text-cyan-400 font-medium">{item.category}</span>
                </div>

                <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${
                  item.status === 'Available'
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                }`}>
                  {item.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 my-2 text-[11px] text-slate-400 font-mono">
                <div>Qty: <span className="text-slate-200">{item.quantity}</span></div>
                <div>Exp: <span className="text-slate-200">{item.expiry}</span></div>
                <div className="col-span-2 flex items-center gap-1 text-slate-400">
                  <MapPin className="w-3 h-3 text-rose-400 flex-shrink-0" />
                  <span className="truncate">{item.donorLocation}</span>
                </div>
              </div>

              {item.status === 'Available' ? (
                <button
                  id={`request-btn-${item.id}`}
                  onClick={() => handleRequest(item.id)}
                  className="w-full py-1.5 px-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                >
                  <Package className="w-3.5 h-3.5" /> Request for Patient
                </button>
              ) : (
                <div className="text-[11px] text-amber-300/90 text-center py-1 bg-amber-950/20 rounded border border-amber-900/30 flex items-center justify-center gap-1">
                  <Clock className="w-3 h-3" /> Pickup / Verification in Progress
                </div>
              )}
            </div>
          ))}
        </div>

        {justRequested && (
          <div className="mt-3 p-2 bg-emerald-950/60 border border-emerald-600/40 rounded-lg text-xs text-emerald-300 text-center flex items-center justify-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            Firestore mutation written & donor notified!
          </div>
        )}
      </div>

      <div className="text-center text-xs text-slate-400 font-mono">
        Stack: Flutter (Dart) • Firebase Authentication • Cloud Firestore • Cloud Storage
      </div>
    </div>
  );
};
