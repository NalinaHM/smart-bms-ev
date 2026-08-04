import React, { useState, useEffect } from 'react';
import { Cpu, Activity, AlertCircle, Layers, TrendingDown, RefreshCw } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function SocSohWorkbench({ state }) {
  const [history, setHistory] = useState([]);
  const [activeMethod, setActiveMethod] = useState('EKF');

  useEffect(() => {
    setHistory((prev) => {
      const next = [...prev, {
        time: state.timestamp,
        coulomb: parseFloat(state.packSocCoulomb.toFixed(2)),
        ocv: parseFloat(state.packSocOcv.toFixed(2)),
        ekf: parseFloat(state.packSocEkf.toFixed(2)),
        soh: parseFloat(state.packSoh.toFixed(2))
      }];
      return next.slice(-40); // Keep last 40 data points
    });
  }, [state.timestamp, state.packSocCoulomb, state.packSocOcv, state.packSocEkf, state.packSoh]);

  const chartData = {
    labels: history.map((h) => `${h.time}s`),
    datasets: [
      {
        label: 'EKF State Estimate (Optimal)',
        data: history.map((h) => h.ekf),
        borderColor: '#38bdf8', // sky-400
        backgroundColor: 'rgba(56, 189, 248, 0.1)',
        borderWidth: 3,
        tension: 0.3,
        fill: true
      },
      {
        label: 'Coulomb Counting (Drift Prone)',
        data: history.map((h) => h.coulomb),
        borderColor: '#f59e0b', // amber-500
        borderDash: [5, 5],
        borderWidth: 2,
        tension: 0.2
      },
      {
        label: 'OCV Table Lookup (Static)',
        data: history.map((h) => h.ocv),
        borderColor: '#10b981', // emerald-500
        borderWidth: 2,
        tension: 0.2
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: '#94a3b8', font: { family: 'monospace', size: 11 } }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: '#0f172a',
        borderColor: '#334155',
        borderWidth: 1
      }
    },
    scales: {
      x: { grid: { color: '#1e293b' }, ticks: { color: '#64748b' } },
      y: {
        grid: { color: '#1e293b' },
        ticks: { color: '#64748b' },
        min: Math.max(0, Math.min(...history.map((h) => Math.min(h.ekf, h.coulomb))) - 5),
        max: Math.min(100, Math.max(...history.map((h) => Math.max(h.ekf, h.coulomb))) + 5)
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview header */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-cyan-400" />
              <span>State of Charge (SOC) & Extended Kalman Filter (EKF) Lab</span>
            </h2>
            <p className="text-xs text-slate-400">
              Comparative analysis of Coulomb Counting vs OCV Method vs 2-RC Equivalent Circuit Extended Kalman Filter
            </p>
          </div>

          <div className="flex items-center gap-2">
            {['EKF', 'COULOMB', 'OCV'].map((method) => (
              <button
                key={method}
                onClick={() => setActiveMethod(method)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                  activeMethod === method
                    ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30'
                    : 'bg-slate-950 text-slate-400 hover:bg-slate-800'
                }`}
              >
                {method}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Telemetry Graph */}
        <div className="mt-4 h-72 w-full">
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Math & Algorithm Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Coulomb Counting */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-amber-400 text-sm">1. Coulomb Counting Method</h3>
              <span className="text-[10px] px-2 py-0.5 rounded bg-amber-950 text-amber-300 font-mono">Open Loop</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Integrates net charge entering and leaving the cell over time:
            </p>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-xs text-amber-300 mb-3">
              SOC(t) = SOC₀ - (1/C) ∫ I(t) dt
            </div>
            <p className="text-xs text-slate-400">
              <strong className="text-slate-200">Limitation:</strong> Accumulates current sensor bias drift over extended drive cycles.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between text-xs font-mono">
            <span className="text-slate-500">Current Value:</span>
            <span className="text-amber-400 font-bold">{state.packSocCoulomb.toFixed(2)}%</span>
          </div>
        </div>

        {/* OCV Lookup */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-emerald-400 text-sm">2. OCV Table Lookup</h3>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 font-mono">Static Mapping</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Maps open circuit voltage to SOC using non-linear NMC electro-chemistry lookup curves:
            </p>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 mb-3">
              SOC = f_lookup(V_ocv)
            </div>
            <p className="text-xs text-slate-400">
              <strong className="text-slate-200">Limitation:</strong> Inaccurate during active acceleration/charging due to voltage sag $I \times R_{int}$.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between text-xs font-mono">
            <span className="text-slate-500">Current Value:</span>
            <span className="text-emerald-400 font-bold">{state.packSocOcv.toFixed(2)}%</span>
          </div>
        </div>

        {/* EKF Method */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between border-cyan-500/30">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-cyan-400 text-sm">3. Extended Kalman Filter (EKF)</h3>
              <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 font-mono">Closed Loop AI</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Fuses Coulomb integration state prediction with real-time terminal voltage correction:
            </p>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-xs text-cyan-300 mb-3">
              x̂_k = x̂_k⁻ + K_k · [y_k - h(x̂_k⁻, u_k)]
            </div>
            <p className="text-xs text-slate-400">
              <strong className="text-slate-200">Advantage:</strong> Eliminates sensor drift while remaining accurate under dynamic loads.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between text-xs font-mono">
            <span className="text-slate-500">Optimal EKF Output:</span>
            <span className="text-cyan-400 font-bold">{state.packSocEkf.toFixed(2)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
