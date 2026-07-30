import { Component } from '@angular/core';
import { PORTFOLIO_SERVICES } from '../../../../data/services.data';
import { SectionTitle } from '../../../../shared/components/section-title/section-title';

@Component({
  selector: 'app-services-section',
  imports: [SectionTitle],
  templateUrl: './services-section.html',
  styleUrl: './services-section.css',
})
export class ServicesSection {
  protected readonly services = PORTFOLIO_SERVICES;

  protected formatIndex(index: number): string {
    return String(index + 1).padStart(2, '0');
  }
}
