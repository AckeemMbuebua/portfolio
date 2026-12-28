import { HAS_CONFIGURED_CONTACT } from '../../data/contact.data';

export interface NavigationItem {
  label: string;
  route: string;
  fragment?: string;
}

const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { label: 'Accueil', route: '/' },
  { label: 'Réalisations', route: '/projets' },
  { label: 'Services', route: '/', fragment: 'services' },
  { label: 'À propos', route: '/', fragment: 'about' },
  { label: 'Parcours', route: '/', fragment: 'course' },
  { label: 'Contact', route: '/', fragment: 'contact' },
];

export const MAIN_NAVIGATION: readonly NavigationItem[] = HAS_CONFIGURED_CONTACT
  ? NAVIGATION_ITEMS
  : NAVIGATION_ITEMS.filter((item) => item.fragment !== 'contact');
