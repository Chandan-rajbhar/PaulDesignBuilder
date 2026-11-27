export interface DifferentiatorItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const differentiatorsData: DifferentiatorItem[] = [
  {
    id: "diff-1",
    title: "Architect-Led Oversight",
    description: "Design intent preserved on-site by licensed architects.",
    icon: "drafting-compass",
  },
  {
    id: "diff-2",
    title: "Transparent Fixed Milestones",
    description: "Detailed line-item accounting and clear milestone billing.",
    icon: "wallet",
  },
  {
    id: "diff-3",
    title: "Local Trades Guild",
    description: "Vetted Chicagoland masons, carpenters, and master tradesmen.",
    icon: "users",
  },
  {
    id: "diff-4",
    title: "High-Performance Envelopes",
    description: "Continuous insulation, airtight construction, and energy efficiency.",
    icon: "leaf",
  },
  {
    id: "diff-5",
    title: "Clear Communication",
    description: "Regular digital progress reports and direct builder access.",
    icon: "message-circle",
  },
];
