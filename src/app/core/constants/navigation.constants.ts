export interface NavigationItem {
  label: string;
  route: string;
  fragment?: string;
}

export const MAIN_NAVIGATION: readonly NavigationItem[] = [
  { label: 'Accueil', route: '/' },
  { label: 'À propos', route: '/', fragment: 'a-propos' },
  { label: 'Projets', route: '/projets' },
  { label: 'Parcours', route: '/', fragment: 'parcours' },
  { label: 'Contact', route: '/', fragment: 'contact' },
];
