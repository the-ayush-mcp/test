/**
 * site-config.js
 * Shared configuration for the ARG Enterprises portal.
 * Config panel (config.html) writes to localStorage.
 * Frontend pages (index.html, etc.) read from localStorage.
 */

const SITE_CONFIG_KEY = 'arg_site_config';

// ── Default Stats Boxes ──
const DEFAULT_STATS_BOXES = [
    {
        id: 1,
        title: 'Total Valves',
        description: 'Total number of valve products',
        value: 'auto',        // 'auto' = computed from DOM, or a number string
        icon: 'fas fa-faucet',
        accentColor: '#3b82f6',
        highlighted: false,
        visible: true,
        order: 1
    },
    {
        id: 2,
        title: 'Categories',
        description: 'Product categories available',
        value: 'auto',
        icon: 'fas fa-layer-group',
        accentColor: '#8b5cf6',
        highlighted: false,
        visible: true,
        order: 2
    },
    {
        id: 3,
        title: 'Matching Search',
        description: 'Results matching current search',
        value: 'auto',
        icon: 'fas fa-search',
        accentColor: '#3b82f6',
        highlighted: true,
        visible: true,
        order: 3
    }
];

// ── Default Valve Catalog ──
const DEFAULT_VALVES = [
    {
        id: 1,
        name: 'Knife Gate Valve',
        category: 'hydraulic',
        description: 'Ideal for thick liquids and slurry applications with precision shut-off.',
        image: 'assets/valves/knife-gate.png', // Default placeholder
        icon: 'fas fa-door-closed',
        hiddenCode: 'CODE-KG-001',
        order: 1
    },
    {
        id: 2,
        name: 'Butterfly Valve',
        category: 'hydraulic',
        description: 'Quarter-turn valve used for regulating flow in large pipe diameters.',
        image: 'assets/valves/butterfly.png',
        icon: 'fas fa-sync',
        order: 2
    },
    {
        id: 3,
        name: 'Ball Valve',
        category: 'hydraulic',
        description: 'High durability and excellent sealing performance for critical operations.',
        image: 'assets/valves/ball.png',
        icon: 'fas fa-circle',
        order: 3
    },
    {
        id: 4,
        name: 'Solenoid Valve',
        category: 'pneumatic',
        description: 'Electromechanically operated valve for precise automated control.',
        image: 'assets/valves/solenoid.png',
        icon: 'fas fa-bolt',
        order: 4
    },
    {
        id: 5,
        name: 'Check Valve',
        category: 'pneumatic',
        description: 'Prevents backflow in systems, ensuring unidirectional fluid movement.',
        image: 'assets/valves/check.png',
        icon: 'fas fa-arrow-right',
        order: 5
    },
    {
        id: 6,
        name: 'Control Valve',
        category: 'pneumatic',
        description: 'Precision control of flow, pressure, and temperature in complex systems.',
        image: 'assets/valves/control.png',
        icon: 'fas fa-sliders-h',
        order: 6
    },
    {
        id: 7,
        name: 'NRV Gate Valve',
        category: 'hydraulic',
        description: 'Non-return valve combined with gate functionality for maximum safety.',
        image: 'assets/valves/nrv-gate.png',
        icon: 'fas fa-shield-alt',
        order: 7
    }
];

// ── Default Product Range ──
const DEFAULT_RANGE = [
    {
        id: 1,
        title: 'Industrial Gearboxes',
        desc: 'Premium quality gearbox components for all industrial applications',
        icon: 'fas fa-cogs',
        iconColor: '#3b82f6',
        image: 'gearbox_hero.png',
        typesLabel: 'Types:',
        typesList: 'Helical, Worm, Planetary, Bevel',
        link: 'gearboxes.html',
        order: 1,
        visible: true
    },
    {
        id: 2,
        title: 'Valves',
        desc: 'Comprehensive range of industrial valves for various applications',
        icon: 'fas fa-faucet',
        iconColor: '#10b981',
        image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/a34491ef-188c-4fd8-a568-d560de43cdb7.png',
        typesLabel: 'Types:',
        typesList: 'Knife Gate, Butterfly, Ball, Control, Solenoid',
        link: 'industrial-valves.html',
        order: 2,
        visible: true
    },
    {
        id: 3,
        title: 'Industrial Motors',
        desc: 'High-performance electric motors for industrial machinery',
        icon: 'fas fa-bolt',
        iconColor: '#ef4444',
        image: 'industrial_motors_hero.png',
        typesLabel: 'Types:',
        typesList: 'AC Induction, DC, Servo, Geared Motors',
        link: 'industrial-motors.html',
        order: 3,
        visible: true
    },
    {
        id: 4,
        title: 'Pumps & Spares',
        desc: 'Industrial pumps and casting solutions for various applications',
        icon: 'fas fa-tint',
        iconColor: '#a855f7',
        image: 'pumps_hero.png',
        typesLabel: 'Range:',
        typesList: 'Slurry, Centrifugal, Process Pumps, Spares',
        link: 'pumps.html',
        order: 4,
        visible: true
    },
    {
        id: 5,
        title: 'Crusher Parts',
        desc: 'Genuine spare parts for crushers and heavy machinery',
        icon: 'fas fa-hammer',
        iconColor: '#f97316',
        image: 'crusher_hero.png',
        typesLabel: 'Components:',
        typesList: 'Jaw Plates, Blow Bars, Mantles, Screen Mesh',
        link: 'crusher-parts.html',
        order: 5,
        visible: true
    },
    {
        id: 6,
        title: 'Electrical Components',
        desc: 'Complete electrical solutions for industrial applications',
        icon: 'fas fa-plug',
        iconColor: '#6366f1',
        image: 'electrical_hero.png',
        typesLabel: 'Products:',
        typesList: 'VFDs, Contactors, Breakers, Industrial Switches',
        link: 'electrical.html',
        order: 6,
        visible: true
    },
    {
        id: 7,
        title: 'Lifting Manipulators',
        desc: 'Zero-gravity handling solutions for ergonomic safety and precision',
        icon: 'fas fa-hand-holding-medical',
        iconColor: '#06b6d4',
        image: 'manipulator_hero.png',
        typesLabel: 'Features:',
        typesList: 'Pneumatic Balancers, Weightless Handling, Ergonomic Hoists',
        link: 'manipulators.html',
        order: 7,
        visible: true
    }
];

// ── Default Gearboxes ──
const DEFAULT_GEARBOXES = [
    {
        id: 1,
        title: 'Helical Gearboxes',
        desc: 'Smooth operation and exceptionally high efficiency with angled teeth for higher load capacities.',
        icon: 'fas fa-cog',
        tags: 'Conveyors • Extruders',
        order: 1
    },
    {
        id: 2,
        title: 'Worm Gearboxes',
        desc: 'Massive speed reduction in a compact footprint with inherent self-locking safety.',
        icon: 'fas fa-screw',
        tags: 'Elevators • Hoists',
        order: 2
    },
    {
        id: 3,
        title: 'Planetary Gearboxes',
        desc: 'Maximum torque density in a minimal volume. Unmatched durability and power.',
        icon: 'fas fa-atom',
        tags: 'Robotics • Turbines',
        order: 3
    },
    {
        id: 4,
        title: 'Bevel Gearboxes',
        desc: 'Efficient power redirection between intersecting shafts, typically at 90 degrees.',
        icon: 'fas fa-project-diagram',
        tags: 'Mining • Differentials',
        order: 4
    }
];

// ── Default Hero ──
const DEFAULT_HERO = {
    title: 'Precision Industrial Solutions',
    subtitle: 'High-performance components and engineering expertise for the most demanding industrial environments.',
    primaryBtn: 'Explore Catalog',
    primaryLink: '#valves',
    secondaryBtn: 'Technical Support',
    secondaryLink: 'contact.html'
};

// ── Default Features (Why Choose Us) ──
const DEFAULT_FEATURES = [
    {
        id: 1,
        title: 'High-Precision Engineering',
        desc: 'Advanced manufacturing processes ensuring sub-micron accuracy in every component.',
        icon: 'fas fa-microchip',
        color: '#3b82f6'
    },
    {
        id: 2,
        title: 'Quality Guaranteed',
        desc: 'Rigorous multi-stage testing and international certification for peace of mind.',
        icon: 'fas fa-check-circle',
        color: '#10b981'
    },
    {
        id: 3,
        title: 'Expert Support',
        desc: 'Round-the-clock technical assistance from our veteran engineering team.',
        icon: 'fas fa-headset',
        color: '#f97316'
    }
];

// ── Default Motors Overview ──
const DEFAULT_MOTORS_OVERVIEW = [
    {
        id: 1,
        title: 'AC Induction Motors',
        desc: 'The workhorse of modern industry. Celebrated for simple, rugged construction and low maintenance. High starting torque and IE3/IE4 efficiency.',
        icon: 'fas fa-bolt',
        tags: 'Mining, Water Treatment, HVAC',
        order: 1
    },
    {
        id: 2,
        title: 'DC Motors',
        desc: 'Unparalleled responsiveness for precise speed control. Constant torque across wide speed ranges for variable-speed operations.',
        icon: 'fas fa-tachometer-alt',
        tags: 'Steel Mills, Paper Mfg, Elevators',
        order: 2
    },
    {
        id: 3,
        title: 'Servo Motors',
        desc: 'Absolute precision and high dynamic response. Integrated feedback systems for exact positioning in automated industrial lines.',
        icon: 'fas fa-robot',
        tags: 'Robotics, CNC Machining, Packaging',
        order: 3
    },
    {
        id: 4,
        title: 'Geared Motors',
        desc: 'High torque at low speeds in a compact unit. Reduces mechanical complexity and improves overall system efficiency.',
        icon: 'fas fa-gears',
        tags: 'Conveyors, Material Handling, Agitators',
        order: 4
    }
];

// ── Default Motors Tech ──
const DEFAULT_MOTORS_TECH = [
    { id: 1, model: 'Standard Induction', power: '0.37 - 315', speed: '750 - 3000', frame: '71 - 355', efficiency: 'IE3', apps: 'Pumps, Fans, General Mfg', order: 1 },
    { id: 2, model: 'Premium Induction', power: '1.1 - 250', speed: '1000 - 3000', frame: '80 - 315', efficiency: 'IE4', apps: 'Compressors, Heavy Duty', order: 2 },
    { id: 3, model: 'DC Series 400', power: '5 - 1500', speed: 'Variable', frame: '180 - 450', efficiency: '92%', apps: 'Steel Mills, Paper Processing', order: 3 },
    { id: 4, model: 'High-Dynamic Servo', power: '0.1 - 45', speed: 'Up to 6000', frame: 'Compact', efficiency: '95%+', apps: 'Robotics, CNC, Packaging', order: 4 },
    { id: 5, model: 'Helical Geared Unit', power: '0.12 - 55', speed: '1 - 500', frame: 'Various', efficiency: '94%', apps: 'Conveyors, Agitators', order: 5 }
];

// ── Default Valves Overview ──
const DEFAULT_VALVES_OVERVIEW = [
    {
        id: 1,
        title: 'Gate Valves',
        desc: 'Unobstructed flow path when open. Robust construction for high-temperature and high-pressure isolation.',
        icon: 'fas fa-door-closed',
        tags: 'Oil & Gas, Power Plants',
        order: 1
    },
    {
        id: 2,
        title: 'Globe Valves',
        desc: 'The industry standard for precision throttling and frequent flow regulation. Indispensable for pressure management.',
        icon: 'fas fa-sliders-h',
        tags: 'Cooling Systems, Chemical Feed',
        order: 2
    },
    {
        id: 3,
        title: 'Ball Valves',
        desc: 'Rapid 90-degree operation with exceptional sealing performance. Low-maintenance and airtight reliability.',
        icon: 'fas fa-circle',
        tags: 'Food & Bev, Industrial Gas',
        order: 3
    },
    {
        id: 4,
        title: 'Butterfly Valves',
        desc: 'Compact, lightweight design for massive fluid volumes. Efficient performance in large-diameter piping.',
        icon: 'fas fa-vector-square',
        tags: 'HVAC Systems, Water Distribution',
        order: 4
    },
    {
        id: 5,
        title: 'Check Valves',
        desc: 'Non-return safety. Automatically prevents backflow to protect sensitive pumps and compressors.',
        icon: 'fas fa-undo',
        tags: 'Boiler Feed, Pump Discharge',
        order: 5
    }
];

// ── Default Valves Tech ──
const DEFAULT_VALVES_TECH = [
    { id: 1, name: "Pneumatic Directional Valve", category: "Pneumatic", tag: "Control Unit", desc: "A precision-engineered unit for directing compressed air to various actuators in industrial systems.", specs: { Ports: "1/4\" - 1/2\" NPT", Pressure: "10 Bar", Actuation: "Air Pilot", Material: "Anodized Aluminum" }, order: 1 },
    { id: 2, name: "Solenoid Valve", category: "Pneumatic", tag: "Electronic", desc: "Electromechanically operated valve designed for rapid switching and automated flow control.", specs: { Ports: "1/8\" - 3/8\" NPT", Pressure: "8.5 Bar", Actuation: "24V DC / 220V AC", Material: "Brass / Stainless Steel" }, order: 2 },
    { id: 3, name: "Manual Valve", category: "Pneumatic", tag: "Mechanical", desc: "Hand-operated mechanical valve providing robust control in environments without electrical power.", specs: { Ports: "1/4\" NPT", Pressure: "12 Bar", Actuation: "Lever / Push Button", Material: "Zinc Die-cast" }, order: 3 },
    { id: 4, name: "Flow Control Valve", category: "Pneumatic", tag: "Flow Regulation", desc: "Provides high-precision adjustment of compressed air speed to control cylinder extension and retraction.", specs: { Ports: "1/4\" Swivel", Pressure: "10 Bar", Actuation: "Needle Screw", Material: "Nickel Plated Brass" }, order: 4 },
    { id: 5, name: "Pressure Control Valve", category: "Pneumatic", tag: "Regulator", desc: "Maintains a constant downstream pressure regardless of fluctuations in the main supply line.", specs: { Ports: "1/2\" NPT", Pressure: "0.5 - 12 Bar", Actuation: "Diaphragm", Material: "Polyamide / Brass" }, order: 5 },
    { id: 6, name: "Check Valve", category: "Pneumatic", tag: "Safety", desc: "Ensures unidirectional air flow while preventing back-pressure damage to sensitive upstream components.", specs: { Ports: "1/4\" - 3/4\"", Pressure: "15 Bar", Actuation: "Poppet / Spring", Material: "Stainless Steel 304" }, order: 6 },
    { id: 7, name: "Quick Exhaust Valve", category: "Pneumatic", tag: "Exhaust", desc: "Increases cylinder speed by allowing exhausted air to vent directly to the atmosphere.", specs: { Ports: "1/4\" - 1/2\"", Pressure: "10 Bar", Actuation: "Differential Pressure", Material: "Aluminum Alloy" }, order: 7 },
    { id: 8, name: "Hydraulic Directional Valve", category: "Hydraulic", tag: "Fluid Direction", desc: "High-pressure multi-stage valve for managing complex fluid paths in heavy machinery.", specs: { Ports: "G 1/2\" - G 1\"", Pressure: "350 Bar", Actuation: "Hydraulic Pilot", Material: "Cast Iron" }, order: 8 },
    { id: 9, name: "Hydraulic Pressure Valve", category: "Hydraulic", tag: "Relief", desc: "Protects hydraulic circuits by limiting the maximum system pressure to a safe, preset value.", specs: { Ports: "G 3/4\"", Pressure: "210 Bar", Actuation: "Direct Operated", Material: "Hardened Steel" }, order: 9 },
    { id: 10, name: "Hydraulic Flow Valve", category: "Hydraulic", tag: "Precision Flow", desc: "Compensates for pressure changes to maintain a constant hydraulic fluid flow rate.", specs: { Ports: "G 1/2\"", Pressure: "250 Bar", Actuation: "Pressure Compensated", Material: "Carbon Steel" }, order: 10 },
    { id: 11, name: "Hydraulic Check Valve", category: "Hydraulic", tag: "Safety", desc: "Zero-leakage poppet valve designed to hold hydraulic loads in place indefinitely.", specs: { Ports: "G 3/8\" - G 1\"", Pressure: "400 Bar", Actuation: "Pilot to Open", Material: "High Tensile Steel" }, order: 11 },
    { id: 12, name: "Proportional Valve", category: "Hydraulic", tag: "Precision Variable", desc: "Provides infinitely variable control of hydraulic flow based on a variable input signal.", specs: { Ports: "CETOP 3 / NG6", Pressure: "315 Bar", Actuation: "Proportional Solenoid", Material: "Steel / Cast Iron" }, order: 12 },
    { id: 13, name: "Cartridge Valve", category: "Hydraulic", tag: "Compact Design", desc: "Compact manifold-integrated valve providing high power density and modularity.", specs: { Ports: "Standard Cavity", Pressure: "420 Bar", Actuation: "Screw-in / Slip-in", Material: "Ductile Iron" }, order: 13 }
];

// ── Default Pumps ──
const DEFAULT_PUMPS = [
    { id: 1, title: 'Centrifugal Pumps', desc: 'The standard for high-volume transfer. Exceptional performance for clean and light-solid media.', icon: 'fas fa-water', order: 1 },
    { id: 2, title: 'Slurry Pumps', desc: 'Engineered for abrasive mining environments. Featuring wear-resistant liners and heavy-duty impellers.', icon: 'fas fa-fill-drip', order: 2 },
    { id: 3, title: 'Process Pumps', desc: 'Built from high-grade alloys to handle hazardous and corrosive fluids without degradation.', icon: 'fas fa-vial', order: 3 },
    { id: 4, title: 'Genuine Spares', desc: 'Impellers, mechanical seals, and shafts. Maintain original performance with verified parts.', icon: 'fas fa-tools', order: 4 }
];

// ── Default Crusher Parts ──
const DEFAULT_CRUSHERS = [
    { id: 1, title: 'Jaw Plates', desc: 'High-manganese alloy surfaces designed for extreme pressure in primary crushing stages.', badge: 'Manganese Steel', tags: 'Metso • Sandvik', order: 1 },
    { id: 2, title: 'Blow Bars', desc: 'Precision blocks for horizontal shaft impactors. Maintains profile for high-quality output.', badge: 'Impact Resistant', tags: 'HSI Crushers', order: 2 },
    { id: 3, title: 'Mantle & Concave', desc: 'Moving and stationary hearts of your cone crusher. Maximizes throughput per set.', badge: 'Precision Fit', tags: 'Cone Crushers', order: 3 },
    { id: 4, title: 'Industrial Mesh', desc: 'Woven wire or high-performance polyurethane. Exceptional resistance to blinding.', badge: 'Accurate Sizing', tags: 'Scalping • Sizing', order: 4 }
];

// ── Default Electrical ──
const DEFAULT_ELECTRICAL = [
    { id: 1, title: 'VFDs', desc: 'Variable Frequency Drives for precise motor control. Save energy and reduce mechanical stress with soft starts.', icon: 'fas fa-sliders-h', order: 1 },
    { id: 2, title: 'Contactors & Relays', desc: 'Industrial-grade switching logic for high-current loads. Flawless control for millions of cycles.', icon: 'fas fa-toggle-on', order: 2 },
    { id: 3, title: 'Circuit Breakers', desc: 'MCB/MCCB safety devices. Rapid-response protection against overloads and short circuits.', icon: 'fas fa-shield-alt', order: 3 }
];

// ── Default Manipulators (Lift) ──
const DEFAULT_MANIPULATORS = {
    features: [
        { id: 1, title: 'Pneumatic Balancers', desc: 'Responsive air-pressure technology for smooth, continuous floatation.', order: 1 },
        { id: 2, title: 'Ergonomic Hoists', desc: 'Variable speed control and exact spatial positioning.', order: 2 },
        { id: 3, title: 'Specialized Grippers', desc: 'Secure, non-destructive handling for irregular geometries.', order: 3 }
    ],
    benefits: [
        { id: 1, title: 'Reduced Fatigue', desc: 'Keep your assembly teams energized and focused throughout the entire shift.', order: 1 },
        { id: 2, title: 'Absolute Precision', desc: 'Achieve millimeter-accurate positioning, reducing cycle times and preventing damage.', order: 2 },
        { id: 3, title: 'Safety Compliance', desc: 'Address ergonomic hazards and lower compensation claims proactively.', order: 3 },
        { id: 4, title: 'Industrial Grade', desc: 'Construction designed to withstand 24/7 manufacturing operations.', order: 4 }
    ]
};

// ── Default Partners ──
const DEFAULT_PARTNERS = [
    { id: 1, name: 'Partner 1', logo: 'assets/partners/logo1.png' },
    { id: 2, name: 'Partner 2', logo: 'assets/partners/logo2.png' },
    { id: 3, name: 'Partner 3', logo: 'assets/partners/logo3.png' },
    { id: 4, name: 'Partner 4', logo: 'assets/partners/logo4.png' },
    { id: 5, name: 'Partner 5', logo: 'assets/partners/logo5.png' }
];

// ── Default About ──
const DEFAULT_ABOUT = {
    title: 'About ARG Enterprises & Solutions',
    desc1: 'With years of experience in the industrial equipment sector, ARG Enterprises & Solutions has established itself as a reliable partner for businesses across various industries. We understand the critical importance of quality equipment and timely delivery in maintaining your operations.',
    desc2: 'Our commitment to excellence, extensive product range, and technical expertise make us the preferred choice for industrial equipment and spare parts. We work closely with leading manufacturers to ensure you get genuine products that meet your specific requirements.',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6e0736c8-8f5c-427c-9bd8-62a06c32ef8b.png',
    stats: [
        { label: 'Products', value: '500+' },
        { label: 'Brands', value: '50+' },
        { label: 'Clients', value: '1000+' },
        { label: 'Support', value: '24/7' }
    ]
};

// ── Default Contact ──
const DEFAULT_CONTACT = {
    address: '123 Industrial Area, Sector 4, Gandhinagar, Gujarat 382010',
    phone: '+91 98765 43210',
    email: 'info@argenterprises.com',
    mapLink: 'https://maps.google.com'
};

/**
 * Load stats boxes config from localStorage (or return defaults).
 */
function loadStatsConfig() {
    try {
        const raw = localStorage.getItem(SITE_CONFIG_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.statsBoxes && Array.isArray(parsed.statsBoxes)) {
                return parsed.statsBoxes;
            }
        }
    } catch (e) {
        console.warn('Failed to parse site config, using defaults:', e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_STATS_BOXES));
}

/**
 * Load valves config from localStorage (or return defaults).
 */
function loadValvesConfig() {
    try {
        const raw = localStorage.getItem(SITE_CONFIG_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.valves && Array.isArray(parsed.valves)) {
                return parsed.valves;
            }
        }
    } catch (e) {
        console.warn('Failed to parse site config for valves, using defaults');
    }
    return JSON.parse(JSON.stringify(DEFAULT_VALVES));
}

/**
 * Load product range config from localStorage.
 */
function loadRangeConfig() {
    try {
        const raw = localStorage.getItem(SITE_CONFIG_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.range && Array.isArray(parsed.range)) {
                return parsed.range;
            }
        }
    } catch (e) {
        console.warn('Failed to parse site config for range');
    }
    return JSON.parse(JSON.stringify(DEFAULT_RANGE));
}

/**
 * Load gearboxes config from localStorage.
 */
function loadGearboxesConfig() {
    try {
        const raw = localStorage.getItem(SITE_CONFIG_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.gearboxes && Array.isArray(parsed.gearboxes)) {
                return parsed.gearboxes;
            }
        }
    } catch (e) {
        console.warn('Failed to parse site config for gearboxes');
    }
    return JSON.parse(JSON.stringify(DEFAULT_GEARBOXES));
}

/**
 * Load motors overview config.
 */
function loadMotorsOverviewConfig() {
    try {
        const raw = localStorage.getItem(SITE_CONFIG_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.motorsOverview) return parsed.motorsOverview;
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_MOTORS_OVERVIEW));
}

/**
 * Load motors tech config.
 */
function loadMotorsTechConfig() {
    try {
        const raw = localStorage.getItem(SITE_CONFIG_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.motorsTech) return parsed.motorsTech;
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_MOTORS_TECH));
}

/**
 * Load valves overview config.
 */
function loadValvesOverviewConfig() {
    try {
        const raw = localStorage.getItem(SITE_CONFIG_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.valvesOverview) return parsed.valvesOverview;
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_VALVES_OVERVIEW));
}

/**
 * Load valves tech config.
 */
function loadValvesTechConfig() {
    try {
        const raw = localStorage.getItem(SITE_CONFIG_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.valvesTech) return parsed.valvesTech;
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_VALVES_TECH));
}

/**
 * Load pumps config.
 */
function loadPumpsConfig() {
    try {
        const raw = localStorage.getItem(SITE_CONFIG_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.pumps) return parsed.pumps;
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_PUMPS));
}

/**
 * Load crushers config.
 */
function loadCrushersConfig() {
    try {
        const raw = localStorage.getItem(SITE_CONFIG_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.crushers) return parsed.crushers;
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_CRUSHERS));
}

/**
 * Load electrical config.
 */
function loadElectricalConfig() {
    try {
        const raw = localStorage.getItem(SITE_CONFIG_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.electrical) return parsed.electrical;
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_ELECTRICAL));
}

/**
 * Load manipulators config.
 */
function loadManipulatorsConfig() {
    try {
        const raw = localStorage.getItem(SITE_CONFIG_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.manipulators) return parsed.manipulators;
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_MANIPULATORS));
}

/**
 * Load Hero config.
 */
function loadHeroConfig() {
    try {
        const raw = localStorage.getItem(SITE_CONFIG_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.hero) return parsed.hero;
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_HERO));
}

/**
 * Load Features config.
 */
function loadFeaturesConfig() {
    try {
        const raw = localStorage.getItem(SITE_CONFIG_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.features) return parsed.features;
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_FEATURES));
}

/**
 * Load Partners config.
 */
function loadPartnersConfig() {
    try {
        const raw = localStorage.getItem(SITE_CONFIG_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.partners) return parsed.partners;
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_PARTNERS));
}

/**
 * Load About config.
 */
function loadAboutConfig() {
    try {
        const raw = localStorage.getItem(SITE_CONFIG_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.about) return parsed.about;
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_ABOUT));
}

/**
 * Load Contact config.
 */
function loadContactConfig() {
    try {
        const raw = localStorage.getItem(SITE_CONFIG_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.contact) return parsed.contact;
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_CONTACT));
}

/**
 * Save stats boxes config to localStorage.
 */
function saveStatsConfig(statsBoxes) {
    try {
        const existing = JSON.parse(localStorage.getItem(SITE_CONFIG_KEY) || '{}');
        existing.statsBoxes = statsBoxes;
        localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(existing));
    } catch (e) {
        console.error('Failed to save site config:', e);
    }
}

/**
 * Save valves config to localStorage.
 */
function saveValvesConfig(valves) {
    try {
        const existing = JSON.parse(localStorage.getItem(SITE_CONFIG_KEY) || '{}');
        existing.valves = valves;
        localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(existing));
    } catch (e) {
        console.error('Failed to save valves config:', e);
    }
}

/**
 * Save product range config.
 */
function saveRangeConfig(range) {
    try {
        const existing = JSON.parse(localStorage.getItem(SITE_CONFIG_KEY) || '{}');
        existing.range = range;
        localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(existing));
    } catch (e) {
        console.error('Failed to save range config:', e);
    }
}

/**
 * Save gearboxes config.
 */
function saveGearboxesConfig(gearboxes) {
    try {
        const existing = JSON.parse(localStorage.getItem(SITE_CONFIG_KEY) || '{}');
        existing.gearboxes = gearboxes;
        localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(existing));
    } catch (e) {
        console.error('Failed to save gearboxes config:', e);
    }
}

/**
 * Save motors overview config.
 */
function saveMotorsOverviewConfig(motors) {
    try {
        const existing = JSON.parse(localStorage.getItem(SITE_CONFIG_KEY) || '{}');
        existing.motorsOverview = motors;
        localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(existing));
    } catch (e) {}
}

/**
 * Save motors tech config.
 */
function saveMotorsTechConfig(motors) {
    try {
        const existing = JSON.parse(localStorage.getItem(SITE_CONFIG_KEY) || '{}');
        existing.motorsTech = motors;
        localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(existing));
    } catch (e) {}
}

/**
 * Save valves overview config.
 */
function saveValvesOverviewConfig(valves) {
    try {
        const existing = JSON.parse(localStorage.getItem(SITE_CONFIG_KEY) || '{}');
        existing.valvesOverview = valves;
        localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(existing));
    } catch (e) {}
}

/**
 * Save valves tech config.
 */
function saveValvesTechConfig(valves) {
    try {
        const existing = JSON.parse(localStorage.getItem(SITE_CONFIG_KEY) || '{}');
        existing.valvesTech = valves;
        localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(existing));
    } catch (e) {}
}

/**
 * Save Hero config.
 */
function saveHeroConfig(hero) {
    try {
        const existing = JSON.parse(localStorage.getItem(SITE_CONFIG_KEY) || '{}');
        existing.hero = hero;
        localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(existing));
    } catch (e) {}
}

/**
 * Save Features config.
 */
function saveFeaturesConfig(features) {
    try {
        const existing = JSON.parse(localStorage.getItem(SITE_CONFIG_KEY) || '{}');
        existing.features = features;
        localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(existing));
    } catch (e) {}
}

/**
 * Save Partners config.
 */
function savePartnersConfig(partners) {
    try {
        const existing = JSON.parse(localStorage.getItem(SITE_CONFIG_KEY) || '{}');
        existing.partners = partners;
        localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(existing));
    } catch (e) {}
}

/**
 * Save About config.
 */
function saveAboutConfig(about) {
    try {
        const existing = JSON.parse(localStorage.getItem(SITE_CONFIG_KEY) || '{}');
        existing.about = about;
        localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(existing));
    } catch (e) {}
}

/**
 * Save Contact config.
 */
function saveContactConfig(contact) {
    try {
        const existing = JSON.parse(localStorage.getItem(SITE_CONFIG_KEY) || '{}');
        existing.contact = contact;
        localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(existing));
    } catch (e) {}
}

/**
 * Save pumps config.
 */
function savePumpsConfig(pumps) {
    try {
        const existing = JSON.parse(localStorage.getItem(SITE_CONFIG_KEY) || '{}');
        existing.pumps = pumps;
        localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(existing));
    } catch (e) {}
}

/**
 * Save crushers config.
 */
function saveCrushersConfig(crushers) {
    try {
        const existing = JSON.parse(localStorage.getItem(SITE_CONFIG_KEY) || '{}');
        existing.crushers = crushers;
        localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(existing));
    } catch (e) {}
}

/**
 * Save electrical config.
 */
function saveElectricalConfig(electrical) {
    try {
        const existing = JSON.parse(localStorage.getItem(SITE_CONFIG_KEY) || '{}');
        existing.electrical = electrical;
        localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(existing));
    } catch (e) {}
}

/**
 * Save manipulators config.
 */
function saveManipulatorsConfig(manipulators) {
    try {
        const existing = JSON.parse(localStorage.getItem(SITE_CONFIG_KEY) || '{}');
        existing.manipulators = manipulators;
        localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(existing));
    } catch (e) {}
}

/**
 * Get next available ID for a new stats box.
 */
function getNextStatsId(statsBoxes) {
    return statsBoxes.length > 0 ? Math.max(...statsBoxes.map(b => b.id)) + 1 : 1;
}

/**
 * Get next available ID for a new valve.
 */
function getNextValveId(valves) {
    return valves.length > 0 ? Math.max(...valves.map(v => v.id)) + 1 : 1;
}

/**
 * Get next available ID for a range category.
 */
function getNextRangeId(range) {
    return range.length > 0 ? Math.max(...range.map(r => r.id)) + 1 : 1;
}

/**
 * Get next available ID for a range category.
 */
function getNextRangeId(range) {
    return range.length > 0 ? Math.max(...range.map(r => r.id)) + 1 : 1;
}
