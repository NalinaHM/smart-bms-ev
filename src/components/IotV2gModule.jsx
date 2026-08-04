import React from 'react';
import { Radio, RefreshCw, Cpu, CheckCircle, Server, Cloud, Power, Send } from 'lucide-react';

export default function IotV2gModule({ state, onSetV2gState }) {
  const isV2gDischarging = state.v2gState === 'DISCHARGING_TO_GRID';
  const isV2gCharging = state.v2gState === 'CHARGING_FROM_GRID';

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <Radio className="w-5 h-5 text-purple-400" />
              <span>IoT Cloud Telemetry & Vehicle-to-Grid (V2G) Station</span>
            </h2>
            <p className="text-xs text-slate-400">
              Bi-directional grid energy trading, cloud fleet analytics, and MQTT telemetry stream
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-950/80 text-emerald-400 text-xs font-mono rounded-xl border border-emerald-800/50">
              <Cloud className="w-4 h-4 animate-pulse text-emerald-400" />
              <span>Firebase Cloud Connected</span>
            </span>
          </div>
        </div>

        {/* V2G Interactive Grid Control */}
        <div className="mt-5 bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
                <Power className="w-4 h-4 text-cyan-400" />
                <span>Bi-Directional Grid Power Inverter Control</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Feeds energy back to smart grid during peak electricity tariff rates or absorbs excess renewable power
              </p>
            </div>

            <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-mono">
              <button
                onClick={() => onSetV2gState('IDLE')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  state.v2gState === 'IDLE' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                V2G Standby
              </button>

              <button
                onClick={() => onSetV2gState('DISCHARGING_TO_GRID')}
                disabled={state.contactorState === 'TRIPPED'}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  isV2gDischarging
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                ⚡ Supply Grid (+35A)
              </button>

              <button
                onClick={() => onSetV2gState('CHARGING_FROM_GRID')}
                disabled={state.contactorState === 'TRIPPED'}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  isV2gCharging
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                🔋 Store Solar (-45A)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Live MQTT JSON Telemetry Stream */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-cyan-400" />
              <h3 className="font-bold text-slate-100 text-sm">Real-Time MQTT Telemetry Stream</h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800/50">
              Packet #{state.telemetryPacketCount}
            </span>
          </div>

          <div className="mt-3 bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto">
            <pre>{JSON.stringify(
              {
                topic: "ev/bms/pack_01/telemetry",
                timestamp: state.timestamp,
                pack_voltage_V: state.packVoltage.toFixed(2),
                pack_current_A: state.packCurrent.toFixed(1),
                soc_ekf_pct: state.packSocEkf.toFixed(1),
                soh_pct: state.packSoh.toFixed(1),
                max_cell_temp_C: state.maxTemp.toFixed(1),
                cooling_mode: state.coolingMode,
                contactor_status: state.contactorState,
                v2g_mode: state.v2gState
              },
              null,
              2
            )}</pre>
          </div>
        </div>

        {/* Cloud Analytics Summary */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
                <Send className="w-4 h-4 text-purple-400" />
                <span>Cloud Predictive Maintenance AI</span>
              </h3>
              <span className="text-xs text-slate-400">Fleet Analytics</span>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-bold text-slate-200">Thermal Degradation Risk: Low</div>
                  <div className="text-slate-400 text-[11px]">Cell temperature distribution is within safe parameters under current drive cycle.</div>
                </div>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-bold text-slate-200">Cell Consistency Score: 98.2%</div>
                  <div className="text-slate-400 text-[11px]">Active balancing effective; cell variance is minimal.</div>
                </div>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-start gap-3">
                <Radio className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-bold text-slate-200">Next Scheduled Service: 14,200 km</div>
                  <div className="text-slate-400 text-[11px]">SOH capacity fade trajectory predicts &gt; 92% retention at 100,000 km.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
