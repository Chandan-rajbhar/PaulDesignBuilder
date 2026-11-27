/**
 * Team Data Layer
 * Authentic Paul Design Builders team members from official company materials.
 */
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  titles: string[];
  initial: string;
  photo: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 'paul-jr',
    name: 'Paul A. Paul, Jr.',
    role: 'Owner & Home Builder',
    titles: [
      'Owner',
      'Home Builder',
      'Chief Supervisor of All Construction Projects',
    ],
    initial: 'P',
    photo: '/images/team/paul-jr.jpg',
  },
  {
    id: 'paul-iii',
    name: 'Paul A. Paul, III',
    role: 'Head of Architectural Design',
    titles: [
      'Head of Architectural Designer',
      'Draftsman & Construction Designer',
      'Proper Construction Services Supervisor',
    ],
    initial: 'P',
    photo: '/images/team/paul-iii.jpg',
  },
  {
    id: 'lucy-paul',
    name: 'Lucy Paul',
    role: 'Realtor & Home Staging Consultant',
    titles: [
      'Realtor',
      'Home Staging Consultant',
      'Customer Liaison for Product Selection',
    ],
    initial: 'L',
    photo: '/images/team/lucy-paul.jpg',
  },
  {
    id: 'jimmy-paul',
    name: 'Jimmy Paul',
    role: 'Web Designer & Marketing Director',
    titles: [
      'Web Designer',
      'Advertising',
      'Social Media Director',
      'Creator of Step Protect Plus',
    ],
    initial: 'J',
    photo: '/images/team/jimmy-paul.jpg',
  },
  {
    id: 'olivia-paul',
    name: 'Olivia Paul',
    role: 'Interior Designer & Consultant',
    titles: [
      'Interior Designer',
      'Residential & Commercial Consultant',
    ],
    initial: 'O',
    photo: '/images/team/olivia-paul.jpg',
  },
];
