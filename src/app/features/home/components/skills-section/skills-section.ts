import { Component } from '@angular/core';
import { SKILL_CATEGORIES } from '../../../../data/skills.data';
import { SectionTitle } from '../../../../shared/components/section-title/section-title';

@Component({
  selector: 'app-skills-section',
  imports: [SectionTitle],
  templateUrl: './skills-section.html',
  styleUrl: './skills-section.css',
})
export class SkillsSection {
  protected readonly categories = SKILL_CATEGORIES;
  protected formatIndex(index: number): string {
    return String(index + 1).padStart(2, '0');
  }
}
