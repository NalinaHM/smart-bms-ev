import React, { useState } from 'react';
import { Battery, Flame, Activity, ShieldAlert, Cpu, CheckCircle2, ArrowRightLeft } from 'lucide-react';

export default function CellMatrix({ cells, onSelectCell, selectedCellId }) {
  const minV = Math.min(...cells.map((c) => c.voltage));
  const maxV = Math.max(...cells.map((c) => c.voltage));
  const vDelta = ((maxV - minV) * 1000).toFixed(1); // mV

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div>
          <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Battery className="w-5 h-5 text-cyan-400" />
            <span>Cell Voltage & Temperature Matrix (12S String)</span>
          </h2>
          <p className="text-xs text-slate-400">AFE Sampling Rate: 100 Hz | Individual Cell Telemetry</p>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="px-3 py-1 bg-slate-950 rounded-lg border border-slate-800 text-slate-300">
            Min: <span className="text-cyan-400 font-bold">{minV.toFixed(3)}V</span>
          </div>
          <div className="px-3 py-1 bg-slate-950 rounded-lg border border-slate-800 text-slate-300">
            Max: <span className="text-amber-400 font-bold">{maxV.toFixed(3)}V</span>
          </div>
          <div className={`px-3 py-1 rounded-lg border font-bold ${
            vDelta > 50 ? 'bg-amber-950/80 border-amber-500/50 text-amber-400' : 'bg-emerald-950/80 border-emerald-500/50 text-emerald-400'
          }`}>
            Delta: {vDelta} mV
          </div>
        </div>
      </div>

      {/* Grid of 12 Cells */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {cells.map((cell) => {
          const isSelected = selectedCellId === cell.id;
          const isHighest = cell.voltage === maxV;
          const isLowest = cell.voltage === minV;
          const isHot = cell.temp > 45;

          return (
            <div
              key={cell.id}
              onClick={() => onSelectCell(cell.id)}
              className={`p-3 rounded-xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? 'bg-slate-800 border-cyan-400 shadow-lg shadow-cyan-500/10 ring-2 ring-cyan-400/30'
                  : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
              }`}
            >
              {/* Top Cell Title & Status Badges */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold font-mono text-slate-300">Cell #{cell.id}</span>
                <div className="flex items-center gap-1">
                  {cell.isBalancing && (
                    <span className="p-1 rounded bg-amber-500/20 text-amber-400 animate-spin" title="Balancing Active">
                      <ArrowRightLeft className="w-3 h-3" />
                    </span>
                  )}
                  {isHighest && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-900/80 text-amber-300 font-bold border border-amber-700/50">
                      MAX
                    </span>
                  )}
                  {isLowest && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-cyan-900/80 text-cyan-300 font-bold border border-cyan-700/50">
                      MIN
                    </span>
                  )}
                </div>
              </div>

              {/* Voltage & Temp Display */}
              <div className="my-2 space-y-1">
                <div className="text-lg font-black font-mono text-slate-100 flex items-baseline justify-between">
                  <span>{cell.voltage.toFixed(3)}</span>
                  <span className="text-xs text-slate-400 font-normal">V</span>
                </div>

                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">SOC: {cell.soc.toFixed(0)}%</span>
                  <span className={`flex items-center gap-0.5 font-bold ${isHot ? 'text-red-400' : 'text-slate-400'}`}>
                    <Flame className="w-3 h-3" />
                    {cell.temp.toFixed(1)}°C
                  </span>
                </div>
              </div>

              {/* Voltage Level Bar */}
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    cell.voltage > 4.15
                      ? 'bg-amber-500'
                      : cell.voltage < 3.2
                      ? 'bg-red-500'
                      : 'bg-emerald-500'
                  }`}
                  style={{ width: `${Math.min(100, Math.max(0, ((cell.voltage - 3.0) / 1.2) * 100))}%` }}
                ></div>
              </div>

              {/* Heat Glow Bar */}
              {isHot && <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full animate-ping"></div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
