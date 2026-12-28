import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostListener,
  ViewChild,
  inject,
  input,
  signal,
} from '@angular/core';
import { GraphicWork } from '../../../../core/models/portfolio-project.model';

@Component({
  selector: 'app-graphic-work-card',
  templateUrl: './graphic-work-card.html',
  styleUrl: './graphic-work-card.css',
})
export class GraphicWorkCard {
  readonly work = input.required<GraphicWork>();
  protected readonly dialogOpen = signal(false);
  private readonly changeDetectorRef = inject(ChangeDetectorRef);

  @ViewChild('dialog') private dialog?: ElementRef<HTMLDialogElement>;
  private openingButton?: HTMLElement;

  protected openDialog(event: Event): void {
    this.openingButton = event.currentTarget as HTMLElement;
    this.dialogOpen.set(true);
    this.changeDetectorRef.detectChanges();

    const dialog = this.dialog?.nativeElement;
    if (!dialog) {
      return;
    }

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }

    dialog
      .querySelector<HTMLButtonElement>('.graphic-dialog__close')
      ?.focus({ preventScroll: true });
  }

  protected closeDialog(): void {
    if (!this.dialogOpen()) {
      return;
    }

    const dialog = this.dialog?.nativeElement;
    this.dialogOpen.set(false);

    if (dialog) {
      if (typeof dialog.close === 'function' && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }

    this.restoreFocus();
  }

  protected onDialogCancel(event: Event): void {
    event.preventDefault();
    this.closeDialog();
  }

  protected onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog?.nativeElement) {
      this.closeDialog();
    }
  }

  protected onDialogKeydown(event: Event): void {
    if (!(event instanceof KeyboardEvent) || event.key !== 'Tab') return;

    const dialog = this.dialog?.nativeElement;
    const close = dialog?.querySelector<HTMLButtonElement>('.graphic-dialog__close');
    const content = dialog?.querySelector<HTMLElement>('.graphic-dialog__content');

    if (event.shiftKey && event.target === close) {
      event.preventDefault();
      content?.focus({ preventScroll: true });
    } else if (!event.shiftKey && event.target === content) {
      event.preventDefault();
      close?.focus({ preventScroll: true });
    }
  }

  @HostListener('document:keydown.escape', ['$event'])
  protected onEscape(event: Event): void {
    if (this.dialogOpen()) {
      event.preventDefault();
      this.closeDialog();
    }
  }

  private restoreFocus(): void {
    queueMicrotask(() => this.openingButton?.focus({ preventScroll: true }));
  }
}
