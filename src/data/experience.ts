import { mriStudy } from "./research";
import type { EducationItem, ExperienceItem } from "./types";

/** Professional, research, and teaching experience — newest first. */
export const experience: ExperienceItem[] = [
  {
    company: "Penn State Electrical Engineering",
    role: "Undergraduate Teaching Fellow",
    period: "Selected for Spring 2027",
    kind: "Teaching",
    summary:
      "Professor Parisa Lotfi and I will work together on EE 310, Electronic Circuit Design I. I took the course in Spring 2026, when I built and tested power supplies, transistor amplifiers, and signal-conditioning circuits.",
    bullets: [],
  },
  {
    company: mriStudy.organization,
    role: mriStudy.role,
    period: mriStudy.period,
    kind: "Research",
    summary:
      "I work with Professor Parisa Lotfi to study how MRI coil geometry and ceramic disk placement affect the electric field near the surface of a simulated load.",
    bullets: [
      "Compared 16 models at 62 MHz, including six controls without a disk",
      "Found that moving the disk 8 mm toward the coil reduced the 99th-percentile surface electric field by more than 15% for both windings, with less than 0.8% loss in transmit efficiency",
    ],
    tech: mriStudy.tech,
  },
  {
    company: "Wabtec Corporation",
    role: "Engineer Intern",
    period: "June–August 2026",
    location: "Astana, Kazakhstan",
    kind: "Internship",
    summary:
      "I helped assemble the first local version of an ES44ACi locomotive auxiliary cabin and wrote the instructions for future builds. I spotted three incorrect wiring harness references and secured approval to correct the drawings. I also helped move 1,700+ test steps into Wabtec Reliance and trained 80 production testers.",
    bullets: [
      "Performed wire routing for the ES44ACi auxiliary cabin's electronic controls in Siemens NX, localizing the US hardware design to Kazakhstani specifications alongside electrical integration and controls engineers",
      "Authored 1,502 operator-facing HMI error messages covering the locomotive's thermal, sensor, mechanical, and electrical fault spectrum",
      "Coordinated three other interns to digitize 26 chapters of commercial test plans",
    ],
    tech: ["Siemens NX", "Wabtec Reliance", "PCR Process", "Wire Harness Design"],
  },
  {
    company: "SYNK",
    role: "Product Engineering Intern",
    period: "May 2026",
    location: "San Francisco, CA",
    kind: "Internship",
    summary:
      "Product engineering for an AI-powered virtual experiences platform, working directly with the founders.",
    bullets: [
      "Developed and tested frontend and backend components for core platform features",
      "Ran user-feedback analysis and feature validation loops with the founding team",
      "Contributed to a 40% reduction in feature iteration time through structured development and feedback workflows",
    ],
    tech: ["TypeScript", "Rapid Prototyping"],
  },
  {
    company: "Chronos",
    role: "Founder",
    period: "Nov 2025 — Present",
    location: "Happy Valley LaunchBox, Penn State",
    kind: "Startup",
    summary:
      "Founded and built an AI-powered scheduling platform for students — product, engineering, and business, solo.",
    bullets: [
      "Architected and shipped the full platform: constraint-based AI scheduling engine, React/TypeScript frontend, Supabase backend, Cloudflare Pages/Workers deployment",
      "Grew to 100+ signed-up users; secured $2,000 in competitive funding after completing the Idea TestLab and MVP DevLab accelerator programs",
      "Conducted 30+ customer discovery interviews; 74% of students surveyed reported significant planning-related stress",
      "Iterated the drag-and-drop calendar view based on direct beta user feedback, after early testers found the initial scheduling flow difficult to adjust manually",
    ],
    tech: ["TypeScript", "React", "Supabase", "Cloudflare"],
    related: ["chronos"],
  },
  {
    company: "CASA-Goes Lab, Penn State",
    role: "Undergraduate Research Assistant",
    period: "June–July 2025",
    location: "University Park, PA",
    kind: "Research",
    summary:
      "Research on controlling autonomous systems with assurances — perception, state estimation, and control pipelines validated in simulation before hardware deployment.",
    bullets: [
      "Implemented and tuned PID control for closed-loop trajectory tracking; integrated odometry, IMU, and camera streams via sensor fusion for real-time state estimation",
      "Designed and executed 100+ controlled experiments validating accuracy and stability under simulated sensor noise — improving trajectory stability by 28% through iterative refinement",
      "Operated a multi-process ROS node graph on Linux, managing real-time publisher/subscriber timing",
    ],
    tech: ["ROS", "Python", "Duckietown", "Docker", "Linux"],
  },
  {
    company: "Pattee & Paterno Libraries, Penn State",
    role: "Team Lead (Tier 2)",
    period: "Jun 2025 — Present",
    location: "University Park, PA",
    kind: "Work",
    summary:
      "Promoted to Tier 2 — the highest student-employee level — leading service operations at Penn State's main library.",
    bullets: [
      "Lead an 8-person service team per shift in a facility serving 500+ patrons a day",
      "Own opening/closing procedures, end-of-day walkthroughs, staff coverage, and queue flow",
      "Handle patron account escalations: fines, billing, and policy enforcement",
    ],
  },
  {
    company: "Penn State Dining",
    role: "Crew Leader",
    period: "Oct 2024 — Oct 2025",
    location: "University Park, PA",
    kind: "Work",
    summary:
      "Supervised student dining staff and redesigned the operation's closing procedure.",
    bullets: [
      "Supervised 7–10 student staff per shift across operations, assignments, and safety compliance",
      "Redesigned the nightly closing procedure, cutting completion time by 45 minutes per shift — consistently finishing ahead of schedule",
    ],
  },
  {
    company: "Alliance Minerals",
    role: "Analyst",
    period: "Dec 2024 — Jan 2025",
    location: "Kazakhstan",
    kind: "Work",
    summary:
      "Mining-sector analysis for a family mineral exploration business during winter break.",
    bullets: [
      "Analyzed KAZRC and CRIRSCO international mineral-reporting standards and JORC code comparisons",
      "Developed mineral-deposit sales methodology and M&A workflow documentation supporting due diligence and investment contract processes",
    ],
  },
  {
    company: "Independent",
    role: "Python Instructor",
    period: "2024 — 2025",
    kind: "Teaching",
    summary: "Taught Python programming to high school students ages 13–17.",
    bullets: [
      "Designed lecture materials from scratch covering data structures and problem-solving fundamentals",
      "Translated technical concepts into age-appropriate instruction for pre-university students",
    ],
  },
];

export const education: EducationItem[] = [
  {
    school: "The Pennsylvania State University",
    credential: "B.S. Electrical Engineering, Minor in Engineering Entrepreneurship",
    period: "Aug 2024 — Dec 2027",
    location: "University Park, PA",
    details: [
      "GPA 3.36 / 4.00",
      "Coursework: Digital Logic Design (Verilog), Circuits & Devices, Signals & Systems, Electronics, Embedded Firmware, Introduction to Robotics Systems (ROS), Programming & Computation, Engineering Design, Engineering Leadership",
    ],
  },
  {
    school: "Charles University, Prague",
    credential: "Certificate — Philosophy, Politics & Economics (TFAS program)",
    period: "Jul — Aug 2025",
    location: "Prague, Czech Republic",
    details: [
      "Summer study abroad with The Fund for American Studies — political economy and cross-cultural study",
    ],
  },
  {
    school: "Nazarbayev Intellectual School of Physics & Mathematics, Astana",
    credential: "Secondary education — Physics & Mathematics specialization",
    period: "2018 — 2024",
    location: "Astana, Kazakhstan",
    details: [
      "Kazakhstan's most competitive secondary track; partnered with Nazarbayev University for robotics mentorship",
    ],
  },
];
