/**
 * Brand Configuration - Single Editable Data Layer
 * Any unknown or pending values are marked with // TODO(owner): confirm
 */
export interface BrandConfig {
  name: string;
  tagline: string;
  shortTagline: string;
  established: number;
  phone: string;
  phoneRaw: string;
  email: string;
  address: string;
  mapUrl: string;
  siteUrl: string;
  socialLinks: Array<{ label: string; url: string; icon: string }>;
  reviewProfileUrl: string;
  serviceAreas: string[];
  experienceStatement: string;
  form: {
    endpoint: string;
  };
}

export const brandConfig: BrandConfig = {
  name: "Paul Design Builders",
  tagline: "Custom homes and residential architecture across Chicagoland",
  shortTagline: "Residential Architecture & Custom Construction",
  established: 0, // TODO(owner): confirm established year if desired
  phone: "(312) 555-0198", // TODO(owner): confirm direct office phone number
  phoneRaw: "3125550198", // TODO(owner): confirm phone number for tel: link
  email: "studio@pauldesignbuilders.com", // TODO(owner): confirm official contact email
  address: "Chicagoland & North Shore Studio, Illinois", // TODO(owner): confirm primary studio address
  mapUrl: "", // TODO(owner): confirm Google Maps link if studio location open to public
  siteUrl: "https://pauldesignbuilders.com", // TODO(owner): confirm canonical domain
  socialLinks: [
    // TODO(owner): confirm official active social media links
  ],
  reviewProfileUrl: "", // TODO(owner): confirm external review URL (e.g. Google Business Profile or Houzz)
  serviceAreas: [
    // Confirmed target Chicagoland municipalities
    "Hinsdale",
    "Oak Park",
    "Naperville",
    "Glencoe",
    "Highland Park",
    "Glen Ellyn",
    "Winnetka",
    "Lake Forest",
    "Western Springs",
    "Burr Ridge",
    "Clarendon Hills",
    "Downers Grove",
  ],
  // Kept EMPTY by default per prompt rules (never assume 30, 50 or any number of years)
  experienceStatement: "", // TODO(owner): confirm personal founder statement if desired
  form: {
    // If endpoint is empty, the app honestly displays "Online submission is not connected yet"
    // with working direct mailto: and tel: contact options!
    endpoint: "", // TODO(owner): set Formspree or custom API submission endpoint (e.g., https://formspree.io/f/xxxxxx)
  },
};
