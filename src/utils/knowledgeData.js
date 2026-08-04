export const KNOWLEDGE_BASE = [
  {
    id: 1,
    title: "1. Introduction to Electric Vehicles",
    badge: "Fundamentals",
    summary: "Electric Vehicles (EVs) utilize stored chemical energy in battery packs to propel electric traction motors with zero tailpipe emissions.",
    sections: [
      {
        subtitle: "Key Components",
        content: "A modern EV consists of five core sub-systems: Battery Pack (energy storage), Electric Traction Motor (BLDC/PMSM/Induction), Motor Controller/Inverter (DC to AC conversion), On-Board Charger (AC to DC conversion), and Powertrain Transmission."
      },
      {
        subtitle: "Trade-offs & Industry Challenges",
        content: "While EVs offer >85% drivetrain efficiency compared to ~25% in Internal Combustion Engines (ICE), challenges remain in cell manufacturing costs, charging station grid density, and volumetric energy density (Wh/L)."
      }
    ]
  },
  {
    id: 2,
    title: "2. Battery Fundamentals",
    badge: "Chemistry & Physics",
    summary: "Lithium-ion chemistries dominate the EV landscape due to high gravimetric energy density (150–260 Wh/kg) and low self-discharge rates.",
    sections: [
      {
        subtitle: "Main Cell Chemistries",
        content: "• NMC (Nickel Manganese Cobalt): High energy density, used in long-range passenger EVs.\n• LFP (Lithium Iron Phosphate): Exceptional thermal stability, 3000+ cycle life, lower raw material cost.\n• Li-Polymer & Solid State: Next-generation solid electrolytes."
      },
      {
        subtitle: "Electrochemical Parameters",
        content: "• Nominal Voltage: 3.6V–3.7V for NMC, 3.2V for LFP.\n• C-Rate: Ratio of charge/discharge current to capacity. 1C discharges 50Ah in 1 hour (50A)."
      }
    ]
  },
  {
    id: 3,
    title: "3. What is a Battery Management System (BMS)?",
    badge: "Core System",
    summary: "The BMS is the electronic brain of the EV battery pack, maintaining safe operating bounds (SOA) and maximizing usable energy output.",
    sections: [
      {
        subtitle: "Primary Directives",
        content: "1. Prevent catastrophic failure (thermal runaway, fires).\n2. Maximize pack range through precise SOC & Cell Balancing.\n3. Prolong SOH by keeping cells within specified voltage and temperature windows."
      }
    ]
  },
  {
    id: 4,
    title: "4. Functions of a BMS",
    badge: "Architecture",
    summary: "Comprehensive breakdown of the primary functions executed continuously by the BMS software and firmware.",
    sections: [
      {
        subtitle: "Telemetry & State Estimation",
        content: "Continuous high-speed ADC sampling of individual cell voltages (mV precision), pack current (shunt/Hall sensor), thermistor temperatures, State of Charge (SOC), and State of Health (SOH)."
      },
      {
        subtitle: "Active Safety Interlocks",
        content: "Triggers pyrofuses, contactors, and balancing MOSFETs to isolate faults before propagation."
      }
    ]
  },
  {
    id: 5,
    title: "5. BMS Hardware Components",
    badge: "Hardware",
    summary: "Hardware architecture including AFEs (Analog Front Ends), microcontrollers, current sensors, and isolation barriers.",
    sections: [
      {
        subtitle: "Component Breakdown",
        content: "• AFE Chips: Dedicated ICs (e.g. LTC6811, bq76952) measuring 12-18 cells in series.\n• Microcontroller: Automotive-grade ARM Cortex-M or Automotive MCU running RTOS & EKF algorithms.\n• Current Sensor: High-side Shunt (high precision) or Hall Effect (galvanic isolation).\n• NTC Thermistors: Distributed sensors glued directly onto cell buses."
      }
    ]
  },
  {
    id: 6,
    title: "6. Battery Pack Configuration",
    badge: "Pack Engineering",
    summary: "Connecting individual cells in Series (S) to build voltage and Parallel (P) to multiply capacity.",
    sections: [
      {
        subtitle: "Configuration Physics",
        content: "• Series (S): $V_{total} = N_s \\times V_{cell}$. E.g., 12S NMC = 12 × 3.7V = 44.4V Nominal (50.4V Max).\n• Parallel (P): $Capacity_{total} = N_p \\times Capacity_{cell}$. E.g., 2P of 2.5Ah = 5.0Ah.\n• Modular Hierarchy: Cell → Parallel Module → Series String → Battery Pack."
      }
    ]
  },
  {
    id: 7,
    title: "7. State of Charge (SOC)",
    badge: "Algorithms",
    summary: "State of Charge represents the instantaneous available capacity expressed as a percentage (0% to 100%).",
    sections: [
      {
        subtitle: "SOC Estimation Methods",
        content: "1. Coulomb Counting: Integrates net current over time: $SOC(t) = SOC_0 - \\frac{1}{C} \\int I(t) dt$. Susceptible to sensor drift.\n2. OCV Method: Relies on battery relaxation curve $V_{ocv}(SOC)$.\n3. Extended Kalman Filter (EKF): Fuses mathematical equivalent circuit models (ECM) with measured voltage to eliminate sensor noise and drift."
      }
    ]
  },
  {
    id: 8,
    title: "8. State of Health (SOH)",
    badge: "Algorithms",
    summary: "SOH measures battery aging compared to its initial pristine factory specifications.",
    sections: [
      {
        subtitle: "Degradation Metrics",
        content: "• Capacity Fade: $SOH_C = \\frac{C_{actual}}{C_{rated}} \\times 100\\%$.\n• Internal Resistance (IR) Growth: Increasing $R_{int}$ causes higher voltage drop $I \\times R_{int}$ and heat generation ($I^2 R$).\n• Retirement Threshold: EV battery packs are considered End-of-Life (EOL) when SOH drops below 70-80%."
      }
    ]
  },
  {
    id: 9,
    title: "9. Cell Balancing",
    badge: "Control Systems",
    summary: "Cell balancing mitigates capacity imbalances caused by manufacturing variances and temperature gradients across the pack.",
    sections: [
      {
        subtitle: "Passive vs Active Balancing",
        content: "• Passive Balancing: Shunts current through bleeding resistors ($I_{bleed} = V / R$) on cells with higher voltage. Simple, low cost, but wastes energy as heat.\n• Active Balancing: Switched capacitors or inductive DC-DC converters transfer charge from highest-voltage cells directly to lower-voltage cells. $>90\\%$ efficient."
      }
    ]
  },
  {
    id: 10,
    title: "10. Protection Mechanisms",
    badge: "Safety",
    summary: "Multi-layer hardware and software safety trip conditions preventing hazardous battery failure modes.",
    sections: [
      {
        subtitle: "Safety Thresholds",
        content: "• Over-Voltage Protection (OVP): Trips charging at >4.25V per cell.\n• Under-Voltage Protection (UVP): Trips discharging at <2.80V per cell.\n• Over-Current Protection (OCP): Isolates main contactors during short circuits (>150A).\n• Thermal Protection (OTP): Shuts down drive power at cell temperatures >55°C."
      }
    ]
  },
  {
    id: 11,
    title: "11. Thermal Management",
    badge: "Thermal Physics",
    summary: "Maintaining battery cells within the optimal operating range of 20°C to 40°C to prevent degradation and thermal runaway.",
    sections: [
      {
        subtitle: "Cooling Architecture",
        content: "• Forced Air Cooling: Simple fan circulation for low C-rate light EVs.\n• Liquid Cooling (Glycol/Water): Cold plates beneath or snake tubes around cells for high power fast-charging EVs.\n• Phase Change Materials (PCM): Absorbs latent thermal energy during peak load pulses."
      }
    ]
  },
  {
    id: 12,
    title: "12. Communication in BMS",
    badge: "Protocols",
    summary: "High-reliability vehicle buses enabling seamless data sharing between BMS, Motor Controller, Charger, and Instrument Cluster.",
    sections: [
      {
        subtitle: "Automotive Network Protocols",
        content: "• CAN Bus (Controller Area Network): High-speed differential bus (500 kbps / CAN-FD) conveying SOC, SOH, cell max/min voltages, and fault flags to the vehicle ECU.\n• UART / SPI / I2C: Internal communication between AFE chips and Master MCU."
      }
    ]
  },
  {
    id: 13,
    title: "13. BMS Algorithms",
    badge: "Software Engineering",
    summary: "Advanced state estimation, equivalent circuit modeling (ECM), and machine learning predictive degradation models.",
    sections: [
      {
        subtitle: "Algorithm Pipeline",
        content: "Combines 2-RC Equivalent Circuit Models (ECM) with online parameter identification to adaptively estimate SOC and SOH under varying ambient temperature and drive profiles."
      }
    ]
  },
  {
    id: 14,
    title: "14. Simulation of BMS",
    badge: "Simulation",
    summary: "Model-Based Design (MBD) using MATLAB/Simulink, LTspice, and software-in-the-loop (SIL) testing.",
    sections: [
      {
        subtitle: "Simulink & Hardware-in-the-Loop",
        content: "Simulates cell voltage variations under standardized drive cycles (WLTP, EPA FTP-75), testing cell balancing duty cycles and contactor control logic before physical pack assembly."
      }
    ]
  },
  {
    id: 15,
    title: "15. IoT Integration in BMS",
    badge: "Cloud Telemetry",
    summary: "Cloud-connected telemetry nodes broadcasting real-time pack telemetry over 4G/5G/MQTT for telemetry analytics.",
    sections: [
      {
        subtitle: "Cloud Intelligence",
        content: "Streaming cell voltages to cloud platforms (ThingsBoard / AWS IoT / Firebase) allows fleet operators to run cloud AI for early detection of anomalous internal shorts and predictive maintenance."
      }
    ]
  },
  {
    id: 16,
    title: "16. Vehicle-to-Grid (V2G) System",
    badge: "Smart Grid",
    summary: "Bi-directional power flow enabling EV batteries to act as distributed energy storage resources for smart power grids.",
    sections: [
      {
        subtitle: "Grid Stabilization",
        content: "During peak electricity grid demand, smart BMS and bi-directional AC/DC chargers discharge power from EV battery back into the grid, earning revenue for EV owners while reducing grid strain."
      }
    ]
  },
  {
    id: 17,
    title: "17. Safety & Standards",
    badge: "Compliance",
    summary: "International automotive safety standards governing hardware reliability, functional safety, and cell testing.",
    sections: [
      {
        subtitle: "Regulatory Framework",
        content: "• ISO 26262: Functional Safety for Road Vehicles (ASIL-C / ASIL-D for BMS).\n• IEC 62660: Reliability and abuse testing for Li-ion traction cells.\n• AIS-048 / AIS-156: Electric Vehicle battery thermal & safety compliance standards in India."
      }
    ]
  },
  {
    id: 18,
    title: "18. Applications of BMS",
    badge: "Industry",
    summary: "BMS applications across mobility sectors from light 2-wheelers to heavy commercial EVs and Stationary Energy Storage Systems (ESS).",
    sections: [
      {
        subtitle: "Use Cases",
        content: "High-voltage passenger electric cars (400V - 800V architectures), E-Bikes/Scooters (48V - 72V packs), Commercial EV Buses, Drones (LiPo packs), and Solar Hybrid Battery Banks."
      }
    ]
  },
  {
    id: 19,
    title: "19. Future Trends",
    badge: "Next-Gen",
    summary: "Emerging technological advancements revolutionizing EV battery intelligence and performance.",
    sections: [
      {
        subtitle: "Innovations",
        content: "• Solid-State Batteries: Non-flammable solid electrolyte operating safely up to 50°C with 400+ Wh/kg.\n• Wireless BMS (wBMS): Eliminates heavy wiring harnesses using secure 2.4GHz mesh networks.\n• AI-Powered Cloud BMS: Machine learning physics-informed neural networks (PINN) predicting battery health."
      }
    ]
  },
  {
    id: 20,
    title: "20. Key Research Areas",
    badge: "R&D Focus",
    summary: "Active academic and industry research frontiers in battery management technology.",
    sections: [
      {
        subtitle: "R&D Domains",
        content: "• Ultra-fast charging (>350 kW) without lithium plating.\n• Early thermal runaway sensing via gas and acoustic emission sensors.\n• Second-life battery repurposing algorithms for stationary solar storage."
      }
    ]
  },
  {
    id: 21,
    title: "21. Reference Materials & Textbooks",
    badge: "Bibliography",
    summary: "Authoritative engineering literature, standards, and academic textbooks for EV & BMS design.",
    sections: [
      {
        subtitle: "Key Recommended Books & Courses",
        content: "1. \"Electric Vehicle Technology Explained\" – James Larminie & John Lowry.\n2. \"Modern Electric, Hybrid Electric, and Fuel Cell Vehicles\" – Mehrdad Ehsani et al.\n3. IEEE Research Papers: \"A Review on Key Technologies in Battery Management Systems of EVs\".\n4. NPTEL / IIT Madras Course: \"Electric Vehicles & BMS Design\".\n5. MATLAB Simulink Battery Modeling & Hardware-in-the-Loop Tutorials."
      }
    ]
  }
];
