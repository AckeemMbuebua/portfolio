import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  CONTACT_INFORMATION,
  ContactInformation,
  hasConfiguredContact,
} from '../../../../data/contact.data';
import { HeroVisual } from '../hero-visual/hero-visual';

@Component({
  selector: 'app-hero-section',
  imports: [RouterLink, HeroVisual],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection {
  readonly contactInformation = input<ContactInformation>(CONTACT_INFORMATION);
  protected readonly hasContact = computed(() => hasConfiguredContact(this.contactInformation()));
  protected readonly showAvailability = computed(
    () => this.hasContact() && this.contactInformation().availableForWork === true,
  );
}
