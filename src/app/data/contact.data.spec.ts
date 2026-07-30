import { CONTACT_INFORMATION, HAS_CONFIGURED_CONTACT, hasConfiguredContact } from './contact.data';

describe('contact data', () => {
  it('should keep contact disabled while no real method is configured', () => {
    expect(CONTACT_INFORMATION.location).toContain('Lubumbashi');
    expect(HAS_CONFIGURED_CONTACT).toBe(false);
  });

  it('should detect any real contact method', () => {
    expect(
      hasConfiguredContact({ email: 'contact@example.com', location: 'Lubumbashi, RDC' }),
    ).toBe(true);
    expect(
      hasConfiguredContact({ github: 'https://github.com/example', location: 'Lubumbashi, RDC' }),
    ).toBe(true);
  });
});
