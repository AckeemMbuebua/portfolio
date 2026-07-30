import { Component, HostListener, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NavigationItem } from '../../core/constants/navigation.constants';

@Component({
  selector: 'app-mobile-navigation',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './mobile-navigation.html',
  styleUrl: './mobile-navigation.css',
})
export class MobileNavigation {
  readonly open = input.required<boolean>();
  readonly items = input.required<readonly NavigationItem[]>();
  readonly closeRequested = output<void>();

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.open()) {
      this.closeRequested.emit();
    }
  }
}
