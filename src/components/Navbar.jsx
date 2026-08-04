import React from 'react';
import { Zap, ShieldCheck, AlertTriangle, RefreshCw, Cpu, BookOpen, Activity, Radio, Thermometer, BatteryCharging } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, state, onReset, onTripReset }) {
  const isTripped = state.contactorState === 'TRIPPED';
  const hasFaults = state.activeFaults.length > 0;

  return (
    <header className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50 px-4 py-3 shadow-2xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Title & Status */}
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-gradient-to-tr from-cyan-600 to-blue-600 rounded-xl shadow-lg shadow-cyan-500/20">
            <Zap className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                Smart BMS Engine
              </h1>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-cyan-400 border border-cyan-800/50 font-mono">
                12S2P NMC Pack
              </span>
            </div>
            <p className="text-xs text-slate-400">Electric Vehicle Battery Management System & Telemetry</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-slate-950/80 p-1.5 rounded-xl border border-slate-800/80 text-xs font-medium">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'dashboard'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Telemetry</span>
          </button>

          <button
            onClick={() => setActiveTab('soc_soh')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'soc_soh'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>SOC & EKF</span>
          </button>

          <button
            onClick={() => setActiveTab('balancing')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'balancing'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <BatteryCharging className="w-4 h-4" />
            <span>Balancing</span>
          </button>

          <button
            onClick={() => setActiveTab('thermal_safety')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'thermal_safety'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Thermometer className="w-4 h-4" />
            <span>Thermal & Safety</span>
          </button>

          <button
            onClick={() => setActiveTab('iot_v2g')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'iot_v2g'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Radio className="w-4 h-4" />
            <span>IoT & V2G</span>
          </button>

          <button
            onClick={() => setActiveTab('knowledge')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'knowledge'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Knowledge Base</span>
          </button>
        </nav>

        {/* Safety Indicator & Controls */}
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono font-semibold ${
            isTripped
              ? 'bg-red-950/80 border-red-500/50 text-red-400 animate-pulse'
              : hasFaults
              ? 'bg-amber-950/80 border-amber-500/50 text-amber-400'
              : 'bg-emerald-950/80 border-emerald-500/50 text-emerald-400'
          }`}>
            {isTripped ? (
              <>
                <AlertTriangle className="w-4 h-4 text-red-400" />
                <span>CONTACTOR TRIPPED</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>SYSTEM NORMAL</span>
              </>
            )}
          </div>

          {isTripped && (
            <button
              onClick={onTripReset}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/30 transition-all"
            >
              Reset Contactor
            </button>
          )}

          <button
            onClick={onReset}
            title="Reset Simulation State"
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all border border-slate-700"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
