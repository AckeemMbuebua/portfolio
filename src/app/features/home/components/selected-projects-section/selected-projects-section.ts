import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FEATURED_GRAPHIC_WORKS, FEATURED_PROJECTS } from '../../../../data/projects.data';
import { ProjectGrid } from '../../../projects/components/project-grid/project-grid';
import { GraphicWorkCard } from '../../../projects/components/graphic-work-card/graphic-work-card';
import { SectionTitle } from '../../../../shared/components/section-title/section-title';

@Component({
  selector: 'app-selected-projects-section',
  imports: [ProjectGrid, GraphicWorkCard, RouterLink, SectionTitle],
  templateUrl: './selected-projects-section.html',
  styleUrl: './selected-projects-section.css',
})
export class SelectedProjectsSection {
  protected readonly projects = FEATURED_PROJECTS;
  protected readonly graphicWorks = FEATURED_GRAPHIC_WORKS;
}
