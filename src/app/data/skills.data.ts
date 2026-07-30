export interface SkillCategory {
  id: string;
  title: string;
  skills: readonly string[];
}

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'front-end',
    title: 'Front-end',
    skills: ['Angular', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'React'],
  },
  {
    id: 'back-end-data',
    title: 'Back-end et données',
    skills: ['Express.js', 'API REST', 'MariaDB'],
  },
  {
    id: 'design-tools',
    title: 'Design et outils',
    skills: ['UI/UX Design', 'Git et GitHub', 'Adobe Photoshop', 'Adobe Illustrator'],
  },
];
