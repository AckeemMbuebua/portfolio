export interface ContactDetail {
  label: string;
  value: string;
}

export interface ProjectTypeOption {
  value: string;
  label: string;
}

export const CONTACT_DETAILS: readonly ContactDetail[] = [
  {
    label: 'Localisation',
    value: 'Lubumbashi, République démocratique du Congo',
  },
  {
    label: 'Disponibilité',
    value: 'Disponible pour des collaborations et opportunités',
  },
];

export const PROJECT_TYPE_OPTIONS: readonly ProjectTypeOption[] = [
  { value: 'website', label: 'Site web' },
  { value: 'web-application', label: 'Application web' },
  { value: 'ui-ux', label: 'Interface UI/UX' },
  { value: 'visual-identity', label: 'Identité visuelle' },
  { value: 'communication', label: 'Support de communication' },
  { value: 'professional-collaboration', label: 'Collaboration professionnelle' },
  { value: 'other', label: 'Autre demande' },
];
