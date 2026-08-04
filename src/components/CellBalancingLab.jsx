import React from 'react';
import { BatteryCharging, Flame, ArrowRightLeft, ShieldCheck, Zap, Activity, Info } from 'lucide-react';

export default function CellBalancingLab({ state, onSetBalancingMode }) {
  const minV = Math.min(...state.cells.map((c) => c.voltage));
  const maxV = Math.max(...state.cells.map((c) => c.voltage));
  const maxCell = state.cells.find((c) => c.voltage === maxV);
  const minCell = state.cells.find((c) => c.voltage === minV);
  const vDeltaMv = ((maxV - minV) * 1000).toFixed(1);

  const activeBalancingCount = state.cells.filter((c) => c.isBalancing).length;

  return (
    <div className="space-y-6">
      {/* Balancing Controls & Status Header */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <BatteryCharging className="w-5 h-5 text-emerald-400" />
              <span>Cell Balancing Control Laboratory</span>
            </h2>
            <p className="text-xs text-slate-400">
              Equalize cell charge levels to prevent early pack cutoff and thermal hot-spots
            </p>
          </div>

          {/* Mode Selector */}
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
            {[
              { id: 'OFF', label: 'OFF (Disabled)' },
              { id: 'PASSIVE', label: 'Passive Bleed' },
              { id: 'ACTIVE', label: 'Active Transfer' }
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => onSetBalancingMode(m.id)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  state.balancingMode === m.id
                    ? m.id === 'ACTIVE'
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                      : m.id === 'PASSIVE'
                      ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30'
                      : 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
            <span className="text-xs text-slate-400 font-medium">Voltage Variance</span>
            <div className={`text-2xl font-black font-mono mt-1 ${vDeltaMv > 40 ? 'text-amber-400' : 'text-emerald-400'}`}>
              {vDeltaMv} <span className="text-xs text-slate-400">mV</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Target: &lt; 15.0 mV</p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
            <span className="text-xs text-slate-400 font-medium">Balancing Mode</span>
            <div className="text-xl font-bold font-mono mt-1 text-slate-200">
              {state.balancingMode === 'PASSIVE'
                ? '🔥 Passive (Resistive)'
                : state.balancingMode === 'ACTIVE'
                ? '⚡ Active (Charge Transfer)'
                : '⏸️ Disabled'}
            </div>
            <p className="text-[10px] text-slate-500 mt-1">{activeBalancingCount} cells currently shunting</p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
            <span className="text-xs text-slate-400 font-medium">Max Cell (Donor)</span>
            <div className="text-xl font-bold font-mono text-amber-400 mt-1">
              Cell #{maxCell?.id} ({maxCell?.voltage.toFixed(3)}V)
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Highest SOC cell</p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
            <span className="text-xs text-slate-400 font-medium">Min Cell (Receiver)</span>
            <div className="text-xl font-bold font-mono text-cyan-400 mt-1">
              Cell #{minCell?.id} ({minCell?.voltage.toFixed(3)}V)
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Lowest SOC cell</p>
          </div>
        </div>
      </div>

      {/* Physics & Topology Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Passive Bleeding Card */}
        <div className={`bg-slate-900/80 border rounded-2xl p-5 shadow-xl transition-all ${
          state.balancingMode === 'PASSIVE' ? 'border-amber-500/50 bg-amber-950/10' : 'border-slate-800'
        }`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-100 text-sm">Passive Balancing Topology</h3>
                <span className="text-xs text-slate-400">Bleeds excess cell energy through MOSFET & resistor</span>
              </div>
            </div>
            <span className="text-xs font-mono px-2.5 py-1 bg-amber-950 text-amber-300 rounded-lg border border-amber-800/50">
              Low Cost / ~0% Efficiency
            </span>
          </div>

          <div className="space-y-3 text-xs text-slate-300">
            <p>
              In passive balancing, when cell voltage exceeds the pack average, the AFE switches ON an internal MOSFET connected in parallel with a shunt resistor ($R_{bleed} \approx 33\Omega$).
            </p>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-amber-300">
              P_dissipated = V_cell² / R_bleed = (3.85V)² / 33Ω ≈ 0.44 Watts (Heat)
            </div>
            <ul className="space-y-1 list-disc list-inside text-slate-400">
              <li>Requires passive thermal dissipation.</li>
              <li>Only operable during charging or resting phases.</li>
              <li>Wastes high-cell energy as ambient thermal dissipation.</li>
            </ul>
          </div>
        </div>

        {/* Active Transfer Card */}
        <div className={`bg-slate-900/80 border rounded-2xl p-5 shadow-xl transition-all ${
          state.balancingMode === 'ACTIVE' ? 'border-emerald-500/50 bg-emerald-950/10' : 'border-slate-800'
        }`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                <ArrowRightLeft className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-100 text-sm">Active Charge Transfer Topology</h3>
                <span className="text-xs text-slate-400">Transfers energy between cells using switched capacitors</span>
              </div>
            </div>
            <span className="text-xs font-mono px-2.5 py-1 bg-emerald-950 text-emerald-300 rounded-lg border border-emerald-800/50">
              High Efficiency (&gt;90%)
            </span>
          </div>

          <div className="space-y-3 text-xs text-slate-300">
            <p>
              Active balancing uses bi-directional DC-DC converters or switched capacitors to move charge from high-voltage cells directly to low-voltage cells without thermal loss.
            </p>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-emerald-300">
              I_transfer = 1.2A (High-speed charge shuttling)
            </div>
            <ul className="space-y-1 list-disc list-inside text-slate-400">
              <li>Operates continuously during drive, regen, and charging cycles.</li>
              <li>Maximizes total usable pack range by &gt;12%.</li>
              <li>Eliminates thermal hot-spots inside the pack module.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
