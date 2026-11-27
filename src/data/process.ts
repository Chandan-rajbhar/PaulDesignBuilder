export interface ProcessStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Consultation",
    subtitle: "Discovery & Site Feasibility",
    description: "On-site review to evaluate zoning, topography, lifestyle, and preliminary budget.",
    icon: "message-square",
  },
  {
    step: 2,
    title: "Design",
    subtitle: "Schematics & 3D Modeling",
    description: "Architectural drawings, spatial floorplans, and collaborative material selections.",
    icon: "compass",
  },
  {
    step: 3,
    title: "Plan Review & Approval",
    subtitle: "Permitting & Specifications",
    description: "Permit-ready construction documentation and finalized specification accounting.",
    icon: "file-check",
  },
  {
    step: 4,
    title: "Construction",
    subtitle: "Master Craftsmanship",
    description: "Dedicated superintendent oversight with regular digital milestone progress logs.",
    icon: "hammer",
  },
  {
    step: 5,
    title: "Completion & Walkthrough",
    subtitle: "Turnkey Handover",
    description: "Final punch-list completion, mechanical orientation, and warranty delivery.",
    icon: "key",
  },
];

export const processNote = "Scope and timelines depend on the project.";
