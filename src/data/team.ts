/**
 * Team Data Layer
 * Strict prompt rule: "If the team array is empty, show a neutral placeholder card reading 'Team profiles coming soon',
 * marked as placeholder in code. Never invent staff."
 */
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  initial: string;
  photo?: string;
  isPlaceholder?: boolean;
}

// Kept empty so the UI cleanly renders the neutral "Team profiles coming soon" card without invented staff
export const teamMembers: TeamMember[] = [];
