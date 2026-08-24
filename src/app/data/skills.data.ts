export interface SkillCategory {
  id: string;
  title: string;
  skills: readonly string[];
}

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'web-development',
    title: 'Développement web',
    skills: ['Angular', 'TypeScript', 'JavaScript', 'React', 'Tailwind CSS', 'Git & GitHub'],
  },
  {
    id: 'interface-experience',
    title: 'UI/UX',
    skills: ['Conception d’interfaces', 'Responsive Design', 'Design systems', 'UI/UX Design'],
  },
  {
    id: 'graphic-design',
    title: 'Graphisme',
    skills: [
      'Identité visuelle',
      'Mise en page',
      'Supports de communication',
      'Adobe Photoshop',
      'Adobe Illustrator',
    ],
  },
];
