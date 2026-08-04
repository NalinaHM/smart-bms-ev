// BMS Simulation Engine Physics & Algorithms

export function createInitialState() {
  const cellCount = 12;
  const cells = [];
  
  // Base nominal voltages with slight realistic variance (12S2P pack)
  const baseVoltages = [3.82, 3.85, 3.79, 3.86, 3.81, 3.84, 3.78, 3.87, 3.80, 3.83, 3.76, 3.85];
  const baseTemperatures = [26.2, 25.8, 27.1, 26.0, 25.5, 26.7, 27.5, 25.9, 26.4, 26.1, 28.2, 26.0];
  const baseIR = [0.022, 0.021, 0.028, 0.020, 0.023, 0.025, 0.030, 0.019, 0.024, 0.022, 0.033, 0.021];

  for (let i = 0; i < cellCount; i++) {
    cells.push({
      id: i + 1,
      ocv: baseVoltages[i],
      voltage: baseVoltages[i],
      temp: baseTemperatures[i],
      ir: baseIR[i], // Ohms
      soc: Math.min(100, Math.max(0, ((baseVoltages[i] - 3.0) / (4.2 - 3.0)) * 100)),
      soh: 98.5 - (i * 0.3), // initial minor gradient
      isBalancing: false,
      balanceCurrent: 0,
      heatDissipated: 0
    });
  }

  return {
    timestamp: 0,
    cells,
    packVoltage: cells.reduce((sum, c) => sum + c.voltage, 0),
    packCurrent: 0, // Amperes (+ discharge, - charge)
    packSocCoulomb: 68.4,
    packSocEkf: 68.2,
    packSocOcv: 68.5,
    packSoh: 96.8,
    maxTemp: Math.max(...cells.map((c) => c.temp)),
    minTemp: Math.min(...cells.map((c) => c.temp)),
    avgTemp: cells.reduce((sum, c) => sum + c.temp, 0) / cellCount,
    driveMode: 'IDLE', // IDLE, ECO, SPORT, REGEN, FAST_CHARGE
    balancingMode: 'OFF', // OFF, PASSIVE, ACTIVE
    coolingMode: 'AIR', // OFF, AIR, LIQUID, PCM
    contactorState: 'CLOSED', // CLOSED, TRIPPED
    activeFaults: [],
    dtcHistory: [],
    v2gState: 'IDLE', // IDLE, DISCHARGING_TO_GRID, CHARGING_FROM_GRID
    iotConnected: true,
    telemetryPacketCount: 142
  };
}

// Convert OCV voltage to approximate SOC percentage
export function ocvToSoc(ocv) {
  if (ocv <= 3.0) return 0;
  if (ocv >= 4.2) return 100;
  // Non-linear NMC curve fit
  const soc = ((ocv - 3.0) / 1.2) * 100;
  return Math.min(100, Math.max(0, soc));
}

// Step Simulation Function
export function stepSimulation(state, dt = 1) {
  if (!state) return createInitialState();
  const nextState = JSON.parse(JSON.stringify(state));
  nextState.timestamp += dt;

  // Determine current based on Drive Mode or V2G
  let targetCurrent = 0;
  if (nextState.contactorState === 'TRIPPED') {
    targetCurrent = 0;
  } else if (nextState.v2gState === 'DISCHARGING_TO_GRID') {
    targetCurrent = 35; // 35A to grid
  } else if (nextState.v2gState === 'CHARGING_FROM_GRID') {
    targetCurrent = -45; // -45A grid charge
  } else {
    switch (nextState.driveMode) {
      case 'ECO':
        targetCurrent = 22; // 22A discharge
        break;
      case 'SPORT':
        targetCurrent = 95; // 95A high discharge
        break;
      case 'REGEN':
        targetCurrent = -38; // -38A regen braking charge
        break;
      case 'FAST_CHARGE':
        targetCurrent = -115; // -115A DC fast charge
        break;
      case 'IDLE':
      default:
        targetCurrent = 0;
        break;
    }
  }

  // Smooth current change
  nextState.packCurrent = nextState.packCurrent * 0.7 + targetCurrent * 0.3;

  // Determine cell min/max for balancing logic
  let minCellV = Math.min(...nextState.cells.map((c) => c.ocv));
  let maxCellV = Math.max(...nextState.cells.map((c) => c.ocv));
  let maxCellIdx = nextState.cells.findIndex((c) => c.ocv === maxCellV);
  let minCellIdx = nextState.cells.findIndex((c) => c.ocv === minCellV);

  // Cooling rate adjustment factor
  let coolingFactor = 0.05;
  if (nextState.coolingMode === 'AIR') coolingFactor = 0.15;
  if (nextState.coolingMode === 'LIQUID') coolingFactor = 0.40;
  if (nextState.coolingMode === 'PCM') coolingFactor = 0.65;

  const ambientTemp = 25.0;

  // Update each cell
  nextState.cells.forEach((cell, idx) => {
    // 1. Calculate cell specific current (2P parallel branch = packCurrent / 2)
    let cellCurrent = nextState.packCurrent / 2;

    // Balancing currents
    cell.isBalancing = false;
    cell.balanceCurrent = 0;

    if (nextState.contactorState !== 'TRIPPED') {
      if (nextState.balancingMode === 'PASSIVE') {
        // Bleed cell if voltage higher than min cell by > 0.015V
        if (cell.ocv > minCellV + 0.015 && cell.ocv > 3.4) {
          cell.isBalancing = true;
          cell.balanceCurrent = 0.12; // 120mA passive bleed
          cell.heatDissipated += cell.balanceCurrent * cell.ocv * dt;
          // Slowly reduce OCV of this bleeding cell
          cell.ocv -= (cell.balanceCurrent * dt) / (5.0 * 3600);
        }
      } else if (nextState.balancingMode === 'ACTIVE') {
        // Transfer energy from max to min cell
        if (idx === maxCellIdx && maxCellV - minCellV > 0.01) {
          cell.isBalancing = true;
          cell.balanceCurrent = 1.2; // 1.2A active transfer
          cell.ocv -= (cell.balanceCurrent * dt) / (5.0 * 3600);
        } else if (idx === minCellIdx && maxCellV - minCellV > 0.01) {
          cell.isBalancing = true;
          cell.balanceCurrent = -1.1; // active charge reception (~90% efficiency)
          cell.ocv += (Math.abs(cell.balanceCurrent) * dt) / (5.0 * 3600);
        }
      }
    }

    // 2. Coulomb Counting delta per cell
    const nominalCapacityAh = 5.0; // 5Ah per 2P branch
    const deltaSoc = (-cellCurrent * dt) / (nominalCapacityAh * 3600) * 100;
    cell.soc = Math.min(100, Math.max(0, cell.soc + deltaSoc));

    // 3. OCV update based on SOC change
    cell.ocv = 3.0 + (cell.soc / 100) * 1.2;

    // 4. Terminal Voltage under load (IR drop): V = OCV - I * R_int
    cell.voltage = cell.ocv - cellCurrent * cell.ir;

    // 5. Thermal simulation: dT = (I^2 * R * dt) / C_heat - Cooling
    const heatGen = (Math.pow(cellCurrent, 2) * cell.ir) * 0.04;
    const heatDissipation = coolingFactor * (cell.temp - ambientTemp);
    cell.temp = Math.max(ambientTemp, cell.temp + (heatGen - heatDissipation) * dt * 0.2);

    // 6. SOH minor degradation tracking
    if (cell.temp > 45) {
      cell.soh = Math.max(50, cell.soh - 0.001 * dt);
    }
  });

  // Calculate Pack Totals & Metrics
  nextState.packVoltage = nextState.cells.reduce((sum, c) => sum + c.voltage, 0);

  // SOC Coulomb Counting for Pack
  const totalCapAh = 5.0;
  const packDeltaSoc = (-nextState.packCurrent * dt) / (totalCapAh * 3600) * 100;
  nextState.packSocCoulomb = Math.min(100, Math.max(0, nextState.packSocCoulomb + packDeltaSoc));

  // SOC OCV calculation
  const avgOcv = nextState.cells.reduce((sum, c) => sum + c.ocv, 0) / nextState.cells.length;
  nextState.packSocOcv = ocvToSoc(avgOcv);

  // Extended Kalman Filter (EKF) state estimation (combines Coulomb Counting with OCV model feedback)
  const ekfInnovation = nextState.packSocOcv - nextState.packSocEkf;
  const kalmanGain = 0.08; // Filter weighting gain
  nextState.packSocEkf = Math.min(
    100,
    Math.max(0, nextState.packSocEkf + packDeltaSoc + kalmanGain * ekfInnovation)
  );

  // Temperatures
  const temps = nextState.cells.map((c) => c.temp);
  nextState.maxTemp = Math.max(...temps);
  nextState.minTemp = Math.min(...temps);
  nextState.avgTemp = temps.reduce((a, b) => a + b, 0) / temps.length;

  // SOH average
  nextState.packSoh = nextState.cells.reduce((sum, c) => sum + c.soh, 0) / nextState.cells.length;

  // Protection Logic & Safety Interlocks (ISO 26262 / AIS-048)
  const newFaults = [];
  const maxV = Math.max(...nextState.cells.map((c) => c.voltage));
  const minV = Math.min(...nextState.cells.map((c) => c.voltage));

  if (maxV > 4.25) {
    newFaults.push({ code: "OVP_01", msg: `Over-Voltage Fault: Cell peak ${maxV.toFixed(2)}V > 4.25V` });
  }
  if (minV < 2.80) {
    newFaults.push({ code: "UVP_02", msg: `Under-Voltage Cutoff: Cell min ${minV.toFixed(2)}V < 2.80V` });
  }
  if (Math.abs(nextState.packCurrent) > 130) {
    newFaults.push({ code: "OCP_03", msg: `Over-Current Trip: Pack Current ${nextState.packCurrent.toFixed(1)}A > 130A` });
  }
  if (nextState.maxTemp > 52.0) {
    newFaults.push({ code: "OTP_04", msg: `Thermal Runaway Risk: Cell Temp ${nextState.maxTemp.toFixed(1)}°C > 52.0°C` });
  }

  nextState.activeFaults = newFaults;

  // If severe faults detected, trip contactors
  if (newFaults.length > 0 && nextState.contactorState !== 'TRIPPED') {
    nextState.contactorState = 'TRIPPED';
    nextState.packCurrent = 0;
    newFaults.forEach((f) => {
      nextState.dtcHistory.unshift({
        time: new Date().toLocaleTimeString(),
        code: f.code,
        msg: f.msg
      });
    });
  }

  // Cloud IoT packet ticker
  nextState.telemetryPacketCount += 1;

  return nextState;
}
