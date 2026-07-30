export interface ContactInformation {
  email?: string;
  whatsapp?: string;
  linkedin?: string;
  github?: string;
  location: string;
  availableForWork?: boolean;
}

export const CONTACT_INFORMATION: ContactInformation = {
  location: 'Lubumbashi, République démocratique du Congo',
};

export function hasConfiguredContact(information: ContactInformation): boolean {
  return Boolean(
    information.email || information.whatsapp || information.linkedin || information.github,
  );
}

export const HAS_CONFIGURED_CONTACT = hasConfiguredContact(CONTACT_INFORMATION);
