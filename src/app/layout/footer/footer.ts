import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MAIN_NAVIGATION } from '../../core/constants/navigation.constants';
import { CONTACT_INFORMATION } from '../../data/contact.data';

interface FooterContactLink {
  label: string;
  href: string;
  external: boolean;
  accessibleLabel: string;
}

@Component({
  selector: 'app-footer',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly navigationItems = MAIN_NAVIGATION;
  protected readonly contactLinks: readonly FooterContactLink[] = [
    {
      label: 'GitHub',
      href: CONTACT_INFORMATION.githubUrl,
      external: true,
      accessibleLabel: `Consulter le profil GitHub de ${CONTACT_INFORMATION.name}`,
    },
    {
      label: 'LinkedIn',
      href: CONTACT_INFORMATION.linkedinUrl,
      external: true,
      accessibleLabel: `Consulter le profil LinkedIn de ${CONTACT_INFORMATION.name}`,
    },
    {
      label: 'Instagram',
      href: CONTACT_INFORMATION.instagramUrl,
      external: true,
      accessibleLabel: `Consulter le profil Instagram de ${CONTACT_INFORMATION.name}`,
    },
    {
      label: 'E-mail',
      href: `mailto:${CONTACT_INFORMATION.email}`,
      external: false,
      accessibleLabel: `Envoyer un e-mail à ${CONTACT_INFORMATION.name}`,
    },
  ];
  protected readonly currentYear = new Date().getFullYear();
}
