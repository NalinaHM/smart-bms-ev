import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import PackOverview from './components/PackOverview';
import CellMatrix from './components/CellMatrix';
import SocSohWorkbench from './components/SocSohWorkbench';
import CellBalancingLab from './components/CellBalancingLab';
import ThermalSafetySystem from './components/ThermalSafetySystem';
import IotV2gModule from './components/IotV2gModule';
import KnowledgeHub from './components/KnowledgeHub';
import { createInitialState, stepSimulation } from './utils/bmsSimulationEngine';
import { Activity, X, Battery, Flame, Zap, Shield, Cpu, RefreshCw } from 'lucide-react';

export default function App() {
  const [state, setState] = useState(() => createInitialState());
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isRunning, setIsRunning] = useState(true);
  const [selectedCellId, setSelectedCellId] = useState(1);
  const [showCellDrawer, setShowCellDrawer] = useState(false);

  // Live simulation tick interval (1 second = 1 second of simulation time)
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setState((prev) => stepSimulation(prev, 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  // Handler functions
  const handleReset = () => {
    setState(createInitialState());
  };

  const handleTripReset = () => {
    setState((prev) => ({
      ...prev,
      contactorState: 'CLOSED',
      activeFaults: [],
      driveMode: 'IDLE'
    }));
  };

  const handleSetDriveMode = (mode) => {
    setState((prev) => ({
      ...prev,
      driveMode: mode,
      v2gState: 'IDLE'
    }));
  };

  const handleSetBalancingMode = (mode) => {
    setState((prev) => ({
      ...prev,
      balancingMode: mode
    }));
  };

  const handleSetCoolingMode = (mode) => {
    setState((prev) => ({
      ...prev,
      coolingMode: mode
    }));
  };

  const handleSetV2gState = (v2gState) => {
    setState((prev) => ({
      ...prev,
      v2gState,
      driveMode: 'IDLE'
    }));
  };

  const handleInjectFault = (faultType) => {
    setState((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      if (faultType === 'OVERCHARGE') {
        next.cells[0].voltage = 4.31;
        next.cells[0].ocv = 4.30;
      } else if (faultType === 'UNDERCHARGE') {
        next.cells[11].voltage = 2.65;
        next.cells[11].ocv = 2.68;
      } else if (faultType === 'OVERCURRENT') {
        next.packCurrent = 160;
      } else if (faultType === 'THERMAL_RUNAWAY') {
        next.cells[4].temp = 59.5;
      }
      return stepSimulation(next, 0.1);
    });
  };

  const handleClearFaults = () => {
    setState((prev) => ({
      ...prev,
      activeFaults: [],
      contactorState: 'CLOSED'
    }));
  };

  const handleSelectCell = (cellId) => {
    setSelectedCellId(cellId);
    setShowCellDrawer(true);
  };

  const selectedCell = state.cells.find((c) => c.id === selectedCellId) || state.cells[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        state={state}
        onReset={handleReset}
        onTripReset={handleTripReset}
      />

      {/* Main Content Body */}
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {activeTab === 'dashboard' && (
          <>
            <PackOverview
              state={state}
              onSetDriveMode={handleSetDriveMode}
              isRunning={isRunning}
              onToggleRun={() => setIsRunning(!isRunning)}
            />
            <CellMatrix
              cells={state.cells}
              onSelectCell={handleSelectCell}
              selectedCellId={selectedCellId}
            />
          </>
        )}

        {activeTab === 'soc_soh' && <SocSohWorkbench state={state} />}

        {activeTab === 'balancing' && (
          <CellBalancingLab state={state} onSetBalancingMode={handleSetBalancingMode} />
        )}

        {activeTab === 'thermal_safety' && (
          <ThermalSafetySystem
            state={state}
            onSetCoolingMode={handleSetCoolingMode}
            onInjectFault={handleInjectFault}
            onClearFaults={handleClearFaults}
          />
        )}

        {activeTab === 'iot_v2g' && (
          <IotV2gModule state={state} onSetV2gState={handleSetV2gState} />
        )}

        {activeTab === 'knowledge' && <KnowledgeHub />}
      </main>

      {/* Cell Diagnostic Slide-out Drawer */}
      {showCellDrawer && selectedCell && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 p-6 space-y-5 overflow-y-auto shadow-2xl animate-in slide-in-from-right">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Battery className="w-5 h-5 text-cyan-400" />
                <h3 className="font-bold text-lg text-slate-100 font-mono">Cell #{selectedCell.id} Diagnostics</h3>
              </div>
              <button
                onClick={() => setShowCellDrawer(false)}
                className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Terminal Voltage</span>
                <span className="text-cyan-400 font-bold text-sm">{selectedCell.voltage.toFixed(3)} V</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Open Circuit Voltage (OCV)</span>
                <span className="text-emerald-400 font-bold text-sm">{selectedCell.ocv.toFixed(3)} V</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Internal Resistance (R_int)</span>
                <span className="text-amber-400 font-bold text-sm">{(selectedCell.ir * 1000).toFixed(1)} mΩ</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Temperature</span>
                <span className={`font-bold text-sm ${selectedCell.temp > 45 ? 'text-red-400' : 'text-slate-200'}`}>
                  {selectedCell.temp.toFixed(1)} °C
                </span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">State of Charge (SOC)</span>
                <span className="text-emerald-400 font-bold text-sm">{selectedCell.soc.toFixed(1)} %</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">State of Health (SOH)</span>
                <span className="text-teal-400 font-bold text-sm">{selectedCell.soh.toFixed(1)} %</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Balancing Status</span>
                <span className={`font-bold ${selectedCell.isBalancing ? 'text-amber-400' : 'text-slate-500'}`}>
                  {selectedCell.isBalancing ? `ACTIVE Bleed (${selectedCell.balanceCurrent}A)` : 'OFF'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
