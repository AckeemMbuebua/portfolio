import { TestBed } from '@angular/core/testing';
import { GRAPHIC_WORKS } from '../../../../data/projects.data';
import { GraphicWorkCard } from './graphic-work-card';

describe('GraphicWorkCard', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [GraphicWorkCard] }).compileComponents();
  });

  it('should render the complete visual and open an accessible dialog', async () => {
    const fixture = TestBed.createComponent(GraphicWorkCard);
    fixture.componentRef.setInput('work', GRAPHIC_WORKS[0]);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector<HTMLButtonElement>('.graphic-work-card__action')!;
    trigger.focus();
    trigger.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const dialog = compiled.querySelector<HTMLDialogElement>('dialog')!;
    const title = compiled.querySelector(`#${dialog.getAttribute('aria-labelledby')}`);

    const cover = compiled.querySelector<HTMLImageElement>('.graphic-work-card__media img')!;
    const coverStyle = getComputedStyle(cover);

    expect(coverStyle.objectFit).toBe('contain');
    expect(coverStyle.width).toBe('100%');
    expect(coverStyle.height).toBe('100%');
    expect(dialog.hasAttribute('open')).toBe(true);
    expect(document.activeElement).toBe(
      compiled.querySelector<HTMLButtonElement>('.graphic-dialog__close'),
    );
    expect(title?.textContent).toContain('JOMAIA TECH');
    expect(compiled.querySelector('.graphic-dialog__description')?.textContent).toContain(
      GRAPHIC_WORKS[0].shortDescription,
    );
  });

  it('should close with the explicit button and restore focus', async () => {
    const fixture = TestBed.createComponent(GraphicWorkCard);
    fixture.componentRef.setInput('work', GRAPHIC_WORKS[0]);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector<HTMLButtonElement>('.graphic-work-card__action')!;
    trigger.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    compiled.querySelector<HTMLButtonElement>('.graphic-dialog__close')!.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('dialog')?.hasAttribute('open')).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it('should close with Escape and restore focus', async () => {
    const fixture = TestBed.createComponent(GraphicWorkCard);
    fixture.componentRef.setInput('work', GRAPHIC_WORKS[0]);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector<HTMLButtonElement>('.graphic-work-card__action')!;
    trigger.click();
    fixture.detectChanges();
    await fixture.whenStable();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('dialog')?.hasAttribute('open')).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });
});
