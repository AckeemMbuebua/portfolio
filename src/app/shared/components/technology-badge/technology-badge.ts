import { Component, input } from '@angular/core';

@Component({
  selector: 'app-technology-badge',
  templateUrl: './technology-badge.html',
  styleUrl: './technology-badge.css',
})
export class TechnologyBadge {
  readonly label = input.required<string>();
}
