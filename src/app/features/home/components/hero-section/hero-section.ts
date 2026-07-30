import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroVisual } from '../hero-visual/hero-visual';

@Component({
  selector: 'app-hero-section',
  imports: [RouterLink, HeroVisual],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection {}
