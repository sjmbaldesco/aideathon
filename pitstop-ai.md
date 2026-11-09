# Project Specification: PitStop AI
### Multimodal AI Vehicle Triage & Visual Repair Assistant

---

## 1. Problem
Everyday drivers lack the mechanical literacy needed to diagnose sudden vehicle breakdowns. Because automotive components operate in enclosed, complex assemblies, most mechanical and electrical failures are completely invisible to the untrained eye. This creates two distinct crises for car owners:

1. **Unsafe DIY Guesswork:** Drivers attempt roadside trial-and-error (e.g., pouring water into hot radiators, improperly jumpstarting batteries, or ignoring critical oil pressure warnings), leading to severe personal injury or irreversible engine damage.
2. **Severe Information Asymmetry & Overcharging:** When towed to independent repair shops (*talyer*), vehicle owners have zero bargaining power. Unscrupulous mechanics exploit this knowledge gap through inflated labor charges, phantom part replacements, and steep markups on generic surplus components.

---

## 2. Target Users

| User Persona | Context & Pain Points | Value Proposition |
| :--- | :--- | :--- |
| **Everyday Commuters & First-Time Car Owners** | Zero mechanical knowledge; high anxiety when dashboard warning lights appear; intimidated by repair shops. | Plain-language triage, immediate safety guidance, and confidence when speaking to mechanics. |
| **TNVS & Gig Delivery Drivers** (Grab, JoyRide, Lalamove) | Vehicle downtime directly wipes out daily income; operate on tight operational margins; cannot afford predatory repair quotes. | Rapid 15-minute DIY recovery for minor issues; instant verification of fair local repair quotes to prevent overcharging. |
| **Provincial Travelers & Long-Distance Drivers** | Stranded on expressways or in unfamiliar provinces far from trusted neighborhood mechanics; vulnerable to predatory towing and roadside scams. | Immediate remote triage to determine whether the vehicle can be safely driven to the next exit or requires emergency recovery. |

---

## 3. AI-Powered Solution
**PitStop AI** is a smartphone-first, multimodal vehicle triage assistant that demystifies automotive repair without requiring expensive external hardware (like OBD-II scanners). 

The platform operates through three sequential layers:
1. **Acoustic & Visual Symptom Triage:** Listens to engine cranking and running sounds, processes dashboard warning indicators, and accepts conversational symptom descriptions to isolate the failure category.
2. **Spatially Grounded Visual Repair Engine:** Analyzes an open-hood photo and draws precise, numbered 2D bounding boxes and directional arrows directly over relevant engine bay components for safe, step-by-step DIY resolutions.
3. **"Talyer Scam Shield" & Localization Engine:** Distinguishes safe DIY interventions from hazardous, professional-only jobs. For professional repairs, it generates an itemized, localized Philippine cost benchmark (parts and labor) and provides drivers with a mechanic-facing script.

---

## 4. AI Integration & Technical Architecture

```
                       [ User Input: Audio + Camera + Symptoms ]
                                          │
                                          ▼
                      ┌───────────────────────────────────────┐
                      │    Multimodal Orchestration Layer    │
                      └───────────────────┬───────────────────┘
                                          │
         ┌────────────────────────────────┼────────────────────────────────┐
         ▼                                ▼                                ▼
┌──────────────────┐            ┌──────────────────┐             ┌──────────────────┐
│ Acoustic Triage  │            │ Vision Grounding │             │  Service-Manual  │
│  (Audio-to-Fault │            │ (Engine Component│             │    RAG Engine    │
│  Classification) │            │ 2D Bounding Box) │             │ (OEM Schematics) │
└────────┬─────────┘            └────────┬─────────┘             └────────┬─────────┘
         │                               │                                │
         └────────────────────────────────┼────────────────────────────────┘
                                          ▼
                      ┌───────────────────────────────────────┐
                      │    Triage Gating & Valuation Agent    │
                      │  - Green: Safe DIY Instructions       │
                      │  - Red: Fair PHP Cost Breakdown       │
                      └───────────────────────────────────────┘
```

### Component Details
* **Acoustic Analysis:** Multimodal audio processing evaluates 5–10 second audio clips of engine cranking or idling. The model extracts frequency features to classify distinct failure signatures (e.g., rapid solenoid clicking indicating battery discharge; high-pitch slipping squeal indicating serpentine belt looseness; irregular rhythmic thuds indicating cylinder misfires).
* **Spatial Grounding & Computer Vision:** Leverages vision models capable of returning normalized 2D bounding box coordinates $[y_{\min}, x_{\min}, y_{\max}, x_{\max}]$. When provided with an engine bay photo, it identifies target components (e.g., negative battery terminal, engine oil dipstick, coolant reservoir, fuse relay box) and renders interactive visual overlays onto the client viewport.
* **Service-Manual RAG Engine:** A vector database (e.g., ChromaDB / Pinecone) populated with chunked technical service manuals, fuse diagram pinouts, and Technical Service Bulletins (TSBs) for targeted vehicle models. Queries pull exact OEM specifications, fluid ratings, and torque limits to eliminate hallucinated DIY advice.
* **Fair Price Benchmark Agent:** A localized reasoning agent calibrated with scraped and survey-backed automotive market data across Metro Manila and surrounding provinces. It computes expected price distributions for replacement parts (surplus/aftermarket vs. OEM) and standard mechanic labor hours.

---

## 5. Key Features

### 1. Acoustic & Dashboard Diagnostic Triage
- Accepts a short audio recording of the engine bay alongside an image of active dashboard warning lights.
- Classifies root causes into Electrical, Cooling, Fuel/Air Delivery, or Mechanical Drive assemblies.

### 2. Spatially Grounded Repair Overlays
- Projects visual guides directly onto the user's camera feed or static photo.
- Displays step-by-step numbered visual pins (e.g., Step 1: "Loosen 10mm bolt on negative clamp", Step 2: "Inspect fuse #14 in engine junction block").

### 3. OEM-Grounded Safety Verification
- Strict retrieval-augmented guardrails ensure the model verifies critical safety parameters (e.g., "Do not open cap while engine is hot; cooling loop is under 1.1 bar pressure").

### 4. "DIY vs. Mechanic" Scam Shield (Philippine Context)
- **Safety Gate System:**
  - 🟢 **Green (Safe DIY):** Low-voltage, accessible fixes requiring standard tools and taking under 15 minutes.
  - 🔴 **Red (Shop Required):** Internal engine, brake hydraulics, transmission, high-voltage, or structural issues.
- **Fair Quote Generator:** For Red issues, produces an itemized Philippine Peso (PHP) breakdown:
  - *Surplus / Replacement Part Range* (e.g., Banawe/Evangelista benchmarks).
  - *OEM / Genuine Part Range*.
  - *Standard Fair Labor Cost* (e.g., ₱600–₱1,200 for minor sensor swap).
  - *Anti-Scam Script:* Generates precise automotive phrases the driver can use so the mechanic knows the owner cannot be easily misled.

---

## 6. Live Hackathon Demonstration Flow (3-Minute Script)

### Target Vehicle: 2019–2022 Toyota Vios 1.3L (Philippines' Most Ubiquitous Commuter Car)

```
[0:00 - 0:45] The Roadside Hook
• Presenter sets the stage: Stranded on the roadside. The car won't turn over.
• Pitch: "Most drivers call a tow truck or get overcharged ₱8,000 at a nearby talyer for a 'blown starter' when it was simply a dirty terminal clamp."

[0:45 - 1:30] Live Demo: Sound Triage
• Presenter plays a 5-second audio clip of a rapid, metallic clicking sound (dead battery starter relay).
• PitStop AI processes the audio and dashboard photo simultaneously.
• Output: 96% match for "Insufficient Cranking Amperage (Battery / Terminal Oxidation)".

[1:30 - 2:15] Live Demo: Spatially Grounded Visual Fix
• Presenter uploads a real photo of a Toyota Vios 1.3 Dual VVT-i engine bay.
• The Vision Model draws a crisp, numbered overlay:
  - Box 1 (Green): Battery negative terminal.
  - Arrow: "Check for white corrosion powder; hand-tighten 10mm nut."
  - Box 2 (Blue): Ground wire chassis connection point.

[2:15 - 2:45] The "Talyer Scam Shield" (The Climax)
• Presenter toggles to a severe scenario: "What if the alternator actually died?" (Red Gate).
• App flags: "MECHANIC REQUIRED — High Roadside Hazard."
• Displays the Fair Price Card:
  - Alternator Replacement (Surplus/Rebuilt): ₱2,800 – ₱3,800
  - Alternator (Brand New OEM Denso): ₱6,500 – ₱8,200
  - Fair Labor Rate: ₱800 – ₱1,500
• Shows the "Mechanic Talking Points" card: "Ask them to bench-test the diode rectifier before consenting to an alternator replacement."

[2:45 - 3:00] Conclusion & Why We Cut Hardware
• Conclude with why zero-hardware smartphone accessibility wins over OBD-II scanners: zero friction, zero hardware cost, instantly accessible to all 12+ million motorists in the Philippines.
```

---

## 7. Expected Impact and Value

### 1. Consumer Financial Protection
* **Direct Cost Savings:** Reduces out-of-pocket repair shop gouging by an estimated 35%–60% for non-technical drivers by anchoring negotiations to verified local benchmark rates.
* **Eliminates Unnecessary Towing:** Up to 20% of common breakdown calls (loose battery ground, blown accessory fuse, coolant top-off) can be resolved roadside in under 15 minutes.

### 2. Physical & Operational Safety
* **Prevents Catastrophic Secondary Damage:** Stops drivers from continuing to drive with fatal conditions (e.g., zero oil pressure, blown head gasket) that would otherwise seize the engine.
* **Reduces DIY Injuries:** The Green/Red safety triage actively stops non-professionals from attempting dangerous repairs (e.g., brake line bleeding or pressurized hot cooling systems).

### 3. Economic Productivity for Fleet & Transport Sectors
* **Downtime Minimization for Gig Economy:** Allows TNVS and logistics drivers to resume work immediately after simple faults without losing an entire day's earnings to shop queues.

### 4. Commercial Viability & Extensibility
* **B2B Fleet Integrations:** Can be licensed as an SDK to ride-hailing platforms, logistics operators, and automotive insurance companies to streamline roadside assistance dispatch and claim validation.
* **Marketplace Potential:** Natural affiliate monetization path for vetted spare parts distributors and certified, transparent repair shops.