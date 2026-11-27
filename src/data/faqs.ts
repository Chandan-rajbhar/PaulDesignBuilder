export interface FAQItem {
  id: string;
  category: 'estimates' | 'architectural' | 'timelines' | 'permits' | 'renovations';
  question: string;
  answer: string;
}

export const faqsData: FAQItem[] = [
  {
    id: "faq-1",
    category: "estimates",
    question: "How do you determine estimates and project costs?",
    answer: "Every custom build begins with a comprehensive site survey and preliminary feasibility study. We prepare transparent line-item estimates aligned with your architectural plans, material selections, and municipal requirements before any construction contract is signed. Scope and timelines depend on the project.",
  },
  {
    id: "faq-2",
    category: "permits",
    question: "Do you handle municipal zoning and building permits?",
    answer: "Yes. We manage architectural drafting, zoning variances, utility coordination, and municipal permitting directly with local Chicagoland building departments, ensuring complete regulatory compliance from pre-groundwork through occupancy certification.",
  },
  {
    id: "faq-3",
    category: "timelines",
    question: "What is the average timeline for a custom ground-up home?",
    answer: "Timelines vary by scale, site topography, and finishes, typically ranging between 10 to 16 months from excavation to final walkthrough. We establish an interactive digital schedule upfront. Scope and timelines depend on the project.",
  },
  {
    id: "faq-4",
    category: "architectural",
    question: "Can we work with you if we already have an architect's plans?",
    answer: "Absolutely. We frequently collaborate with outside architectural firms as general contractor and master builder. Our team performs constructability evaluations alongside your designer to ensure execution honors their aesthetic vision with structural integrity.",
  },
  {
    id: "faq-5",
    category: "renovations",
    question: "What is the difference between custom building and major renovation?",
    answer: "Custom ground-up construction creates a purpose-designed foundation, envelope, and floorplan entirely from untouched soil. A major renovation preserves existing structural footprints or historical facades while modernizing framing, mechanicals, insulation, and custom millwork.",
  },
  {
    id: "faq-6",
    category: "estimates",
    question: "Are your builds covered by a structural warranty?",
    answer: "Yes. Residential completions carry a comprehensive 10-year major structural warranty alongside our dedicated 2-year craftsmanship and mechanical systems guarantee, backed by an annual post-handover review.",
  },
];
