import { Component } from '@angular/core';
import { SectionTitle } from '../../../../shared/components/section-title/section-title';

@Component({
  selector: 'app-about-section',
  imports: [SectionTitle],
  templateUrl: './about-section.html',
  styleUrl: './about-section.css',
})
export class AboutSection {
  protected readonly profileHighlights = [
    'Basé à Lubumbashi, RDC',
    'Développeur front-end chez CINOLU',
    'Disponible pour des collaborations',
  ] as const;
}
