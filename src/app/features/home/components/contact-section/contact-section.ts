import { Component, computed, input } from '@angular/core';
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
}

@Component({
  selector: 'app-contact-section',
  imports: [SectionTitle],
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.css',
})
export class ContactSection {
  readonly information = input<ContactInformation>(CONTACT_INFORMATION);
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
      });
    }

    if (information.whatsapp) {
      const href = information.whatsapp.startsWith('http')
        ? information.whatsapp
        : `https://wa.me/${information.whatsapp.replace(/\D/g, '')}`;
      links.push({ label: 'WhatsApp', value: information.whatsapp, href, external: true });
    }

    if (information.linkedin) {
      links.push({
        label: 'LinkedIn',
        value: 'Voir le profil',
        href: information.linkedin,
        external: true,
      });
    }

    if (information.github) {
      links.push({
        label: 'GitHub',
        value: 'Voir le profil',
        href: information.github,
        external: true,
      });
    }

    return links;
  });
}
