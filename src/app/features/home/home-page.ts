import { Component } from '@angular/core';
import { HAS_CONFIGURED_CONTACT } from '../../data/contact.data';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';
import { AboutSection } from './components/about-section/about-section';
import { ContactSection } from './components/contact-section/contact-section';
import { ExperienceSection } from './components/experience-section/experience-section';
import { HeroSection } from './components/hero-section/hero-section';
import { SelectedProjectsSection } from './components/selected-projects-section/selected-projects-section';
import { ServicesSection } from './components/services-section/services-section';
import { SkillsSection } from './components/skills-section/skills-section';

@Component({
  selector: 'app-home-page',
  imports: [
    HeroSection,
    AboutSection,
    SelectedProjectsSection,
    SkillsSection,
    ServicesSection,
    ExperienceSection,
    ContactSection,
    RevealOnScrollDirective,
  ],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  protected readonly hasConfiguredContact = HAS_CONFIGURED_CONTACT;
}
