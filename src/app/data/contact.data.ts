export interface ContactInformation {
  name: string;
  email: string;
  phoneDisplay: string;
  phoneInternational: string;
  whatsappUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  location: string;
  availableForWork: boolean;
}

export const CONTACT_INFORMATION: ContactInformation = {
  name: 'Ackeem Mbuebua',
  email: 'mbueuaka@gmail.com',
  phoneDisplay: '+243 970 228 283',
  phoneInternational: '+243970228283',
  whatsappUrl: 'https://wa.me/243970228283',
  githubUrl: 'https://github.com/AckeemMbuebua',
  linkedinUrl: 'https://www.linkedin.com/in/ackeem-mbuebua/',
  instagramUrl: 'https://www.instagram.com/ackeemmbuebua/',
  location: 'Lubumbashi, RDC',
  availableForWork: true,
};

export function hasConfiguredContact(information: ContactInformation): boolean {
  return Boolean(
    information.email ||
    information.whatsappUrl ||
    information.linkedinUrl ||
    information.githubUrl ||
    information.instagramUrl,
  );
}

export const HAS_CONFIGURED_CONTACT = hasConfiguredContact(CONTACT_INFORMATION);
