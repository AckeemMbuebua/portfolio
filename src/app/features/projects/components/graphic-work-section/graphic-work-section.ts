import { Component } from '@angular/core';
import { GRAPHIC_WORKS } from '../../../../data/projects.data';

@Component({
  selector: 'app-graphic-work-section',
  templateUrl: './graphic-work-section.html',
  styleUrl: './graphic-work-section.css',
})
export class GraphicWorkSection {
  protected readonly works = GRAPHIC_WORKS;
}
