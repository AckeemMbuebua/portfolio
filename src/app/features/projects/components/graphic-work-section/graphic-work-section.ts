import { Component, input } from '@angular/core';
import { GraphicWork } from '../../../../core/models/portfolio-project.model';
import { GRAPHIC_WORKS } from '../../../../data/projects.data';
import { GraphicWorkCard } from '../graphic-work-card/graphic-work-card';

@Component({
  selector: 'app-graphic-work-section',
  imports: [GraphicWorkCard],
  templateUrl: './graphic-work-section.html',
  styleUrl: './graphic-work-section.css',
})
export class GraphicWorkSection {
  readonly works = input<readonly GraphicWork[]>(GRAPHIC_WORKS);
}
