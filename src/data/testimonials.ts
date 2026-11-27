/**
 * Testimonials Data Layer
 * Strict rule: "only if verified/approved testimonials exist, otherwise omit the section.
 * Do NOT invent customer reviews."
 */
export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  attribution: string;
  approved: boolean;
  isPlaceholder?: boolean;
}

// Omitted until official approved testimonials are supplied by owner
export const testimonialsData: TestimonialItem[] = [];
