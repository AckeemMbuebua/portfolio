import { Component } from '@angular/core';
import { PORTFOLIO_EDUCATION, PORTFOLIO_EXPERIENCES } from '../../../../data/experience.data';
import { SectionTitle } from '../../../../shared/components/section-title/section-title';

@Component({
  selector: 'app-experience-section',
  imports: [SectionTitle],
  templateUrl: './experience-section.html',
  styleUrl: './experience-section.css',
})
export class ExperienceSection {
  protected readonly experiences = PORTFOLIO_EXPERIENCES;
  protected readonly education = PORTFOLIO_EDUCATION;

  protected formatIndex(index: number): string {
    return String(index + 1).padStart(2, '0');
  }
}
