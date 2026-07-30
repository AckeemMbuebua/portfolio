import { DOCUMENT } from '@angular/common';
import { AfterViewInit, Component, computed, inject, input } from '@angular/core';
import {
  CONTACT_INFORMATION,
  ContactInformation,
  hasConfiguredContact,
} from '../../../../data/contact.data';
import { SectionTitle } from '../../../../shared/components/section-title/section-title';

interface ContactLink {
  label: string;
  value: string;
  href: string;
  external: boolean;
  accessibleLabel: string;
  primary: boolean;
}

@Component({
  selector: 'app-contact-section',
  imports: [SectionTitle],
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.css',
})
export class ContactSection implements AfterViewInit {
  readonly information = input<ContactInformation>(CONTACT_INFORMATION);
  private readonly document = inject(DOCUMENT);
  protected readonly hasContact = computed(() => hasConfiguredContact(this.information()));
  protected readonly links = computed<readonly ContactLink[]>(() => {
    const information = this.information();
    const links: ContactLink[] = [];

    if (information.email) {
      links.push({
        label: 'E-mail',
        value: information.email,
        href: `mailto:${information.email}`,
        external: false,
        accessibleLabel: `Envoyer un e-mail à ${information.name}`,
        primary: true,
      });
    }

    if (information.whatsappUrl) {
      links.push({
        label: 'WhatsApp',
        value: information.phoneDisplay,
        href: information.whatsappUrl,
        external: true,
        accessibleLabel: `Contacter ${information.name} sur WhatsApp`,
        primary: true,
      });
    }

    if (information.phoneInternational) {
      links.push({
        label: 'Téléphone',
        value: information.phoneDisplay,
        href: `tel:${information.phoneInternational}`,
        external: false,
        accessibleLabel: `Appeler ${information.name}`,
        primary: false,
      });
    }

    if (information.linkedinUrl) {
      links.push({
        label: 'LinkedIn',
        value: 'Profil professionnel',
        href: information.linkedinUrl,
        external: true,
        accessibleLabel: `Consulter le profil LinkedIn de ${information.name}`,
        primary: false,
      });
    }

    if (information.githubUrl) {
      links.push({
        label: 'GitHub',
        value: 'Projets et code',
        href: information.githubUrl,
        external: true,
        accessibleLabel: `Consulter le profil GitHub de ${information.name}`,
        primary: false,
      });
    }

    if (information.instagramUrl) {
      links.push({
        label: 'Instagram',
        value: 'Travaux et publications',
        href: information.instagramUrl,
        external: true,
        accessibleLabel: `Consulter le profil Instagram de ${information.name}`,
        primary: false,
      });
    }

    return links;
  });

  ngAfterViewInit(): void {
    const view = this.document.defaultView;

    if (!view || view.location.hash !== '#contact') {
      return;
    }

    const alignContactSection = (): void => {
      this.document.getElementById('contact')?.scrollIntoView({ block: 'start' });
    };

    view.requestAnimationFrame(alignContactSection);
    view.setTimeout(alignContactSection, 250);
    view.setTimeout(alignContactSection, 750);
  }
}
