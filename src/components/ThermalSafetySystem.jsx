import React from 'react';
import { Thermometer, ShieldAlert, AlertTriangle, Wind, Droplets, Box, Zap, AlertOctagon, CheckCircle2, History } from 'lucide-react';

export default function ThermalSafetySystem({ state, onSetCoolingMode, onInjectFault, onClearFaults }) {
  const isThermalWarning = state.maxTemp > 45;
  const isThermalCritical = state.maxTemp > 52;

  return (
    <div className="space-y-6">
      {/* Header & Cooling Controls */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <Thermometer className="w-5 h-5 text-amber-400" />
              <span>Thermal Management & ISO 26262 Protection System</span>
            </h2>
            <p className="text-xs text-slate-400">
              NTC Thermistor Monitoring, Active Chiller Cooling, and Safety Interlocks
            </p>
          </div>

          {/* Cooling Mode Selector */}
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
            {[
              { id: 'OFF', label: 'Cooling OFF', icon: Wind },
              { id: 'AIR', label: 'Forced Air', icon: Wind },
              { id: 'LIQUID', label: 'Liquid Glycol', icon: Droplets },
              { id: 'PCM', label: 'PCM Solid', icon: Box }
            ].map((c) => {
              const Icon = c.icon;
              return (
                <button
                  key={c.id}
                  onClick={() => onSetCoolingMode(c.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all ${
                    state.coolingMode === c.id
                      ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{c.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Thermal Telemetry Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
            <span className="text-xs text-slate-400 font-medium">Max Cell Temperature</span>
            <div className={`text-2xl font-black font-mono mt-1 ${isThermalCritical ? 'text-red-400' : isThermalWarning ? 'text-amber-400' : 'text-emerald-400'}`}>
              {state.maxTemp.toFixed(1)}°C
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Trip Limit: &gt; 52.0°C</p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
            <span className="text-xs text-slate-400 font-medium">Average Temp</span>
            <div className="text-2xl font-black font-mono text-cyan-400 mt-1">
              {state.avgTemp.toFixed(1)}°C
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Ambient: 25.0°C</p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
            <span className="text-xs text-slate-400 font-medium">Active Cooling Mode</span>
            <div className="text-xl font-bold font-mono text-cyan-300 mt-1">
              {state.coolingMode}
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Heat Extraction Rate: High</p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
            <span className="text-xs text-slate-400 font-medium">Contactor Pyrofuse</span>
            <div className={`text-xl font-bold font-mono mt-1 ${state.contactorState === 'TRIPPED' ? 'text-red-400' : 'text-emerald-400'}`}>
              {state.contactorState === 'TRIPPED' ? '⚡ DISCONNECTED' : '🔒 ENGAGED'}
            </div>
            <p className="text-[10px] text-slate-500 mt-1">ASIL-D Rated Relay</p>
          </div>
        </div>
      </div>

      {/* Interactive Fault Injection Suite */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Hardware-in-the-Loop (HIL) Fault Injection Simulator</span>
            </h3>
            <p className="text-xs text-slate-400">Trigger extreme conditions to test BMS trip protection mechanisms</p>
          </div>

          {state.activeFaults.length > 0 && (
            <button
              onClick={onClearFaults}
              className="px-3 py-1.5 text-xs font-bold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
            >
              Clear Active Faults
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
          <button
            onClick={() => onInjectFault('OVERCHARGE')}
            className="p-3 bg-slate-950 hover:bg-red-950/40 border border-slate-800 hover:border-red-500/50 rounded-xl text-left transition-all"
          >
            <div className="text-xs font-bold text-red-400 font-mono">Fault #1: Overcharge</div>
            <div className="text-[10px] text-slate-400 mt-1">Force Cell Voltage &gt; 4.28V (OVP)</div>
          </button>

          <button
            onClick={() => onInjectFault('UNDERCHARGE')}
            className="p-3 bg-slate-950 hover:bg-amber-950/40 border border-slate-800 hover:border-amber-500/50 rounded-xl text-left transition-all"
          >
            <div className="text-xs font-bold text-amber-400 font-mono">Fault #2: Deep Discharge</div>
            <div className="text-[10px] text-slate-400 mt-1">Force Cell Voltage &lt; 2.70V (UVP)</div>
          </button>

          <button
            onClick={() => onInjectFault('OVERCURRENT')}
            className="p-3 bg-slate-950 hover:bg-purple-950/40 border border-slate-800 hover:border-purple-500/50 rounded-xl text-left transition-all"
          >
            <div className="text-xs font-bold text-purple-400 font-mono">Fault #3: Short Circuit</div>
            <div className="text-[10px] text-slate-400 mt-1">Force Current Spike &gt; 155A (OCP)</div>
          </button>

          <button
            onClick={() => onInjectFault('THERMAL_RUNAWAY')}
            className="p-3 bg-slate-950 hover:bg-orange-950/40 border border-slate-800 hover:border-orange-500/50 rounded-xl text-left transition-all"
          >
            <div className="text-xs font-bold text-orange-400 font-mono">Fault #4: Thermal Runaway</div>
            <div className="text-[10px] text-slate-400 mt-1">Spike Temp &gt; 58.0°C (OTP)</div>
          </button>
        </div>
      </div>

      {/* ISO 26262 Diagnostic Trouble Code (DTC) Log */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-cyan-400" />
            <h3 className="font-bold text-slate-100 text-sm">ISO 26262 / AIS-048 Diagnostic Trouble Code (DTC) Log</h3>
          </div>
          <span className="text-xs font-mono text-slate-400">{state.dtcHistory.length} Recorded Fault Events</span>
        </div>

        <div className="mt-3 space-y-2 max-h-48 overflow-y-auto pr-1">
          {state.dtcHistory.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>No fault codes logged. All automotive safety systems operating normally.</span>
            </div>
          ) : (
            state.dtcHistory.map((dtc, idx) => (
              <div key={idx} className="p-2.5 bg-slate-950 rounded-xl border border-red-900/40 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="px-2 py-0.5 rounded bg-red-950 text-red-400 font-mono font-bold border border-red-800/50">
                    {dtc.code}
                  </span>
                  <span className="text-slate-200">{dtc.msg}</span>
                </div>
                <span className="text-[10px] font-mono text-slate-500">{dtc.time}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
