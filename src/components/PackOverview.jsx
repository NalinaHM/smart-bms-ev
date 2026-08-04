import React from 'react';
import { Gauge, Zap, Flame, Heart, BatteryCharging, Gauge as Speedometer, Play, Pause } from 'lucide-react';

export default function PackOverview({ state, onSetDriveMode, isRunning, onToggleRun }) {
  const packKw = ((state.packVoltage * state.packCurrent) / 1000).toFixed(2);
  const isCharging = state.packCurrent < -1;
  const isDischarging = state.packCurrent > 1;

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-5">
      {/* Control Bar: Drive Cycles & Sim Play/Pause */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Drive Mode:</span>
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
            {[
              { id: 'IDLE', label: 'Idle (0A)' },
              { id: 'ECO', label: 'Eco Drive (22A)' },
              { id: 'SPORT', label: 'Sport (95A)' },
              { id: 'REGEN', label: 'Regen (-38A)' },
              { id: 'FAST_CHARGE', label: 'DC Charge (-115A)' },
            ].map((mode) => (
              <button
                key={mode.id}
                onClick={() => onSetDriveMode(mode.id)}
                disabled={state.contactorState === 'TRIPPED'}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  state.driveMode === mode.id
                    ? mode.id === 'SPORT'
                      ? 'bg-amber-600 text-white shadow-md'
                      : mode.id.includes('CHARGE') || mode.id === 'REGEN'
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'bg-cyan-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onToggleRun}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-lg ${
              isRunning
                ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-amber-600/30'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/30'
            }`}
          >
            {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isRunning ? 'Pause Sim' : 'Resume Sim'}</span>
          </button>
        </div>
      </div>

      {/* Main HUD Instrumentation Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Pack Voltage */}
        <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden group hover:border-cyan-500/50 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Pack Voltage</span>
            <Gauge className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-black text-cyan-400 font-mono">
              {state.packVoltage.toFixed(2)} <span className="text-sm font-sans font-normal text-slate-400">V</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-1">12S Config (33.6V - 50.4V)</div>
          </div>
          <div className="absolute bottom-0 left-0 h-1 bg-cyan-500" style={{ width: `${((state.packVoltage - 33.6) / (50.4 - 33.6)) * 100}%` }}></div>
        </div>

        {/* Pack Current */}
        <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden group hover:border-blue-500/50 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Pack Current</span>
            <Zap className={`w-4 h-4 ${isCharging ? 'text-emerald-400' : isDischarging ? 'text-amber-400' : 'text-slate-400'}`} />
          </div>
          <div className="mt-2">
            <div className={`text-2xl font-black font-mono ${isCharging ? 'text-emerald-400' : isDischarging ? 'text-amber-400' : 'text-slate-300'}`}>
              {state.packCurrent > 0 ? `+${state.packCurrent.toFixed(1)}` : state.packCurrent.toFixed(1)}{' '}
              <span className="text-sm font-sans font-normal text-slate-400">A</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-1">
              {isCharging ? '⚡ Charging' : isDischarging ? '🔥 Discharging' : 'Standby'}
            </div>
          </div>
        </div>

        {/* Pack Power */}
        <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden group hover:border-purple-500/50 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Active Power</span>
            <Speedometer className="w-4 h-4 text-purple-400" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-black text-purple-400 font-mono">
              {Math.abs(packKw)} <span className="text-sm font-sans font-normal text-slate-400">kW</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-1">
              {packKw < 0 ? 'Regenerating Power' : 'Delivering to Inverter'}
            </div>
          </div>
        </div>

        {/* State of Charge (SOC) */}
        <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden group hover:border-emerald-500/50 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>State of Charge</span>
            <BatteryCharging className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-black text-emerald-400 font-mono">
              {state.packSocEkf.toFixed(1)} <span className="text-sm font-sans font-normal text-slate-400">%</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-1">EKF Estimated SOC</div>
          </div>
          <div className="absolute bottom-0 left-0 h-1 bg-emerald-500 transition-all" style={{ width: `${state.packSocEkf}%` }}></div>
        </div>

        {/* State of Health (SOH) */}
        <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden group hover:border-teal-500/50 transition-all">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>State of Health</span>
            <Heart className="w-4 h-4 text-teal-400" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-black text-teal-400 font-mono">
              {state.packSoh.toFixed(1)} <span className="text-sm font-sans font-normal text-slate-400">%</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-1">Rated 5.0Ah Capacity</div>
          </div>
          <div className="absolute bottom-0 left-0 h-1 bg-teal-500" style={{ width: `${state.packSoh}%` }}></div>
        </div>

        {/* Max Cell Temp */}
        <div className={`bg-slate-950/60 border rounded-xl p-4 flex flex-col justify-between relative overflow-hidden transition-all ${
          state.maxTemp > 50 ? 'border-red-500/80 bg-red-950/20' : 'border-slate-800/80 hover:border-amber-500/50'
        }`}>
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Max Cell Temp</span>
            <Flame className={`w-4 h-4 ${state.maxTemp > 45 ? 'text-red-400 animate-pulse' : 'text-amber-400'}`} />
          </div>
          <div className="mt-2">
            <div className={`text-2xl font-black font-mono ${state.maxTemp > 50 ? 'text-red-400' : 'text-amber-400'}`}>
              {state.maxTemp.toFixed(1)} <span className="text-sm font-sans font-normal text-slate-400">°C</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-1">Avg: {state.avgTemp.toFixed(1)}°C (Limit: 52°C)</div>
          </div>
          <div
            className={`absolute bottom-0 left-0 h-1 transition-all ${state.maxTemp > 45 ? 'bg-red-500' : 'bg-amber-500'}`}
            style={{ width: `${Math.min(100, (state.maxTemp / 60) * 100)}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
