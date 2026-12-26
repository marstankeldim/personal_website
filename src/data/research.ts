import type { ResearchArea } from "./types";

export const ceta = {
  title: "Ontology-Grounded Test Adequacy for Cyber Developmental Test and Evaluation",
  authors: ["Ayan Ospan", "Mark Mahon"],
  journal: "The ITEA Journal of Test and Evaluation",
  issue: "Volume 47, Issue 4 · December 2026",
  url: "https://itea.org/journals/volume-47-4/ontology-grounded-test-adequacy-cyber-developmental/",
  pdf: "https://itea.org/wp-content/uploads/2026/12/ITEA-Journal-47-4-Ontology-Grounded-Test-Adequacy.pdf",
  doi: "10.61278/itea.47.4.1005",
  body: [
    "A team can check every item on a test plan and still miss a sequence of events that disrupts a critical function. I developed Cyber Evaluation Test Adequacy (CETA) to make those gaps visible.",
    "Our framework connects a system’s components, known weaknesses, threats, and mission requirements in a knowledge graph. For each path above a chosen impact threshold, it asks what the team actually tested. It distinguishes a test of the whole path from separate tests that depend on assumptions about how the pieces fit together.",
    "The paper proposes six metrics and a plan for evaluating the framework. A language model can suggest tests for uncovered paths. Engineers still have to review and run them before they count as evidence.",
  ],
  workshop: {
    slides: "/workshop/CETA_ITEA2026_Presentation_Final.pdf",
    paper: "/workshop/ceta_paper.pdf",
  },
} as const;

export const mriStudy = {
  id: "mri-coils",
  title: "MRI coil design and simulation",
  role: "Undergraduate Researcher",
  organization: "Lotfi Lab, Penn State",
  advisor: "Professor Parisa Lotfi",
  period: "September 2026–present",
  tech: ["Ansys HFSS", "Python", "Computational electromagnetics"],
  body: [
    "Would changing a coil’s winding have a larger effect than moving a ceramic disk? I compared 16 models at 62 MHz, including six disk-free controls. To isolate placement, I held the coil 26 mm from the simulated load and compared fields at the same deep magnetic excitation.",
    "Moving the disk 8 mm toward the coil reduced the 99th-percentile electric field near the surface by 15.9% for the loop and 15.3% for the spiral. Transmit efficiency fell by less than 0.8% for either winding.",
    "Two methods of calculating the field agreed on the placement trend but diverged near the edge of the disk-free models. That leaves a separate question open. Does adding a disk improve performance over using the coil alone?",
  ],
  measurements: [
    { movement: 0, loop: 111.08, spiral: 114.58 },
    { movement: 4, loop: 101.33, spiral: 104.94 },
    { movement: 8, loop: 93.39, spiral: 97.00 },
  ],
};

export const researchAreas: ResearchArea[] = [
  mriStudy,
  {
    title: "Controlling Autonomous Systems with Assurances",
    role: "Undergraduate Research Assistant",
    organization: "CASA-Goes Lab, Penn State",
    period: "June–July 2025",
    body: [
      "How reliably can a robot complete a task when its sensors are noisy? I built perception and control pipelines for ROS-based robots and tested them in simulation before hardware deployment.",
      "The workflow runs on the Duckietown framework: an image-processing pipeline finds the lane, odometry and IMU data estimate where the robot actually is, and PID control keeps it tracking. The research contribution is in the validation methodology — designing simulation environments that stress the system across dynamic scenarios and identify failure modes early.",
    ],
    bullets: [
      "Built Python-based perception modules: color filtering, edge detection, masking, and spatial awareness in ROS nodes",
      "Implemented and tuned PID control with odometry, IMU, and camera sensor fusion for real-time state estimation",
      "Designed and executed 100+ controlled simulation experiments under injected sensor noise",
      "Improved trajectory stability by 28% through iterative numerical refinement and failure-mode analysis",
      "Operated multi-process ROS node graphs on Linux with real-time publisher/subscriber timing constraints",
    ],
    tech: ["ROS", "Python", "Duckietown", "Docker", "Linux", "PID Control", "Sensor Fusion"],
  },
  {
    title: "Discrete Event Systems & Supervisory Control",
    organization: "DESops (University of Michigan) — contributor & research user",
    period: "2025",
    body: [
      "Formal methods are the other half of trustworthy autonomy. DESops is a University of Michigan Python library for discrete event systems — finite-state automata, parallel and product compositions, observer computation, supervisory control, and opacity enforcement. I made minor contributions to the library and used it for academic research in formal methods and the control theory of autonomous systems.",
      "Where the CASA-Goes work validates behavior empirically, discrete event systems let you prove properties about it: what a supervisor can permit, what an observer can infer, what an outside party can or cannot deduce about system state. The combination — empirical robustness testing plus formal guarantees — is the direction I find most interesting.",
    ],
    tech: ["Python", "Automata Theory", "Supervisory Control", "Formal Methods"],
  },
];

export const researchInterests: string[] = [
  "Verifiable autonomy — control systems whose safety claims can be tested and proven, not just demonstrated",
  "Simulation-first robustness validation — finding failure modes before hardware does",
  "Formal methods for control: discrete event systems, supervisory control, opacity",
  "Distributed systems correctness — consensus, replication, and fault tolerance (explored hands-on in DKVS)",
  "Rigorous evaluation of AI systems — statistically honest benchmarking (explored in EvalForge)",
];
