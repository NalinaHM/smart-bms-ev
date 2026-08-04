# ⚡ Smart Battery Management System (BMS) for Electric Vehicles

[![React](https://img.shields.io/badge/React-19.0-blue?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-v4.0-38BDF8?logo=tailwindcss)](https://tailwindcss.com/)
[![Chart.js](https://img.shields.io/badge/Chart.js-4.0-FF6384?logo=chart.js)](https://www.chartjs.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Standards](https://img.shields.io/badge/Safety-ISO%2026262%20%7C%20AIS--048-orange)](https://www.iso.org/standard/68383.html)

A high-fidelity, interactive **Smart Battery Management System (BMS) Telemetry & Physics Simulation Dashboard** for Electric Vehicles (EVs). Built with React, Vite, Tailwind CSS, Chart.js, and Lucide icons based on a comprehensive 21-point EV BMS engineering specification.

---

## 🚀 Live Demo & Offline Dashboard

- 🌐 **Live Web Application**: Open locally on `http://localhost:5173/`
- 📄 **Standalone Offline HTML**: Open [`Smart_BMS_Dashboard.html`](file:///D:/EV%20project/Smart_BMS_Dashboard.html) directly in any web browser without needing a Node.js server.

---

## 🌟 Key System Modules & Features

### 1. 📊 Real-Time Pack & 12S Cell Telemetry Matrix
- **12S2P NMC Battery Pack Grid**: Real-time voltage (mV precision), internal resistance ($R_{int}$), temperature ($T_{cell}$), and State of Charge ($SOC$) monitoring for 12 series modules.
- **Drive Cycle Simulator**: Interactive controls for **Eco Drive** (22A), **Sport Drive** (95A), **Regen Braking** (-38A), **DC Fast Charge** (-115A), and **Idle** (0A).
- **Instrumentation HUD**: High-tech gauges displaying Pack Voltage, Current, Active Power (kW), EKF Estimated SOC %, SOH %, and Max Temp.

### 2. 🧠 SOC & Extended Kalman Filter (EKF) Laboratory
- **State Estimation Algorithms**:
  - **Coulomb Counting**: $SOC(t) = SOC_0 - \frac{1}{C} \int I(t) dt$
  - **Open Circuit Voltage (OCV) Lookup**: Non-linear NMC battery electrochemistry curve fit.
  - **Extended Kalman Filter (EKF)**: Fuses state propagation with voltage observation feedback to eliminate sensor drift.
- **Dynamic Graphing**: Live real-time comparative line chart rendered with Chart.js.

### 3. ⚖️ Cell Balancing Laboratory
- **Passive Balancing (Resistive Bleed)**: Shunts excess cell voltage through bleed resistors ($R_{bleed} \approx 33\Omega$) as thermal energy.
- **Active Balancing (Charge Shuttling)**: High-efficiency (>90%) switched-capacitor charge transfer between highest and lowest cells.
- **Voltage Convergence Track**: Live monitoring of cell voltage delta (Target: $<15$ mV).

### 4. 🛡️ Thermal Management & ISO 26262 Safety Protection
- **Cooling Control Architectures**: Toggle between **Forced Air**, **Liquid Glycol Chiller**, and **Phase Change Material (PCM)**.
- **Hardware-in-the-Loop (HIL) Fault Injection**: Simulated triggers for:
  - Over-Voltage Protection (OVP > 4.25V)
  - Under-Voltage Protection (UVP < 2.80V)
  - Over-Current Protection (OCP > 130A)
  - Thermal Runaway Protection (OTP > 52°C)
- **DTC Diagnostic Logger**: ISO 26262 ASIL-D functional safety trip relay logging.

### 5. 📡 IoT Cloud Telemetry & Vehicle-to-Grid (V2G)
- **MQTT Telemetry Stream**: Live JSON telemetry stream (`ev/bms/pack_01/telemetry`).
- **V2G Inverter Station**: Bi-directional grid power flow supplying grid demand (+35A) or storing excess renewable power (-45A).

### 6. 📚 21-Topic EV Engineering Knowledge Hub
- Interactive, searchable engineering library covering all 21 core topics:
  1. Introduction to Electric Vehicles
  2. Battery Fundamentals (Li-ion, NMC, LFP)
  3. BMS Definitions & Directives
  4. BMS Telemetry & Control Functions
  5. BMS Hardware Architecture (AFEs, MCUs, Shunts)
  6. Battery Pack Configurations (12S2P Series/Parallel)
  7. State of Charge (SOC) Estimation
  8. State of Health (SOH) & Capacity Fade
  9. Cell Balancing Topologies (Passive vs Active)
  10. Multi-layer Protection Mechanisms
  11. Thermal Management & Cooling Systems
  12. Automotive Communication Protocols (CAN, UART, SPI)
  13. BMS Algorithms & Equivalent Circuit Modeling
  14. BMS Simulation & Model-Based Design (Simulink)
  15. IoT Cloud Telemetry & Predictive AI
  16. Vehicle-to-Grid (V2G) Bi-directional Charging
  17. Safety Standards (ISO 26262, IEC 62660, AIS-048)
  18. Industrial Applications (Cars, Scooters, ESS)
  19. Next-Gen Future Trends (Solid-State, Wireless BMS)
  20. Key R&D Focus Areas
  21. Recommended Reference Materials & Literature

---

## 🛠️ Mathematical Models & Formulations

- **Cell Terminal Voltage**: 
  $$V_{cell} = OCV(SOC) - I_{cell} \times R_{int}$$
- **Coulomb Counting SOC**:
  $$SOC(t) = SOC_0 - \frac{1}{C_{rated}} \int_{0}^{t} I(\tau) d\tau \times 100\%$$
- **Thermal Heat Generation**:
  $$\Delta T = \left( \frac{I_{cell}^2 \cdot R_{int}}{C_{heat}} - k_{cool} \cdot (T_{cell} - T_{ambient}) \right) \Delta t$$
- **State of Health (SOH)**:
  $$SOH = \frac{C_{current}}{C_{rated}} \times 100\%$$

---

## 💻 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/NalinaHM/smart-bms-ev.git
cd smart-bms-ev
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open **`http://localhost:5173/`** in your browser.

### 4. Build Production Bundle
```bash
npm run build
```

---

## 📁 Repository Directory Structure

```
smart-bms-ev/
├── index.html
├── package.json
├── vite.config.js
├── Smart_BMS_Dashboard.html       # Standalone single-file HTML preview
├── README.md
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── components/
│   │   ├── Navbar.jsx             # Navigation header & safety status
│   │   ├── PackOverview.jsx       # Real-time HUD gauges & drive cycle controls
│   │   ├── CellMatrix.jsx         # 12S cell voltage & temperature grid
│   │   ├── SocSohWorkbench.jsx    # EKF vs Coulomb counting graph
│   │   ├── CellBalancingLab.jsx   # Passive vs Active balancing laboratory
│   │   ├── ThermalSafetySystem.jsx# Thermal map & HIL fault injection suite
│   │   ├── IotV2gModule.jsx       # MQTT JSON stream & V2G station
│   │   └── KnowledgeHub.jsx       # 21-topic EV engineering library
│   └── utils/
│       ├── bmsSimulationEngine.js # High-fidelity physics simulation engine
│       └── knowledgeData.js       # Structured 21-topic reference dataset
```

---

## 📜 License

This project is licensed under the **MIT License**.

Developed with ❤️ for Electric Vehicle research & battery management engineering.
