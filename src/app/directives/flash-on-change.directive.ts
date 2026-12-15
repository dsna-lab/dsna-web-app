import { Directive, ElementRef, Input, OnChanges, OnDestroy, Renderer2, SimpleChanges } from '@angular/core';

/**
 * Pulses an element with the shared `.dsna-flash` animation whenever its bound
 * value changes (the first render is ignored so page load stays calm).
 *
 * Uses only Angular core + a CSS class, so no animation package is required.
 */
@Directive({
  selector: '[appFlashOnChange]',
  standalone: true
})
export class FlashOnChangeDirective implements OnChanges, OnDestroy {
  @Input('appFlashOnChange') value: unknown = undefined;

  private firstChange = true;
  private timer?: ReturnType<typeof setTimeout>;

  constructor(
    private readonly elementRef: ElementRef<HTMLElement>,
    private readonly renderer: Renderer2
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['value']) {
      return;
    }
    if (this.firstChange) {
      this.firstChange = false;
      return;
    }

    const node = this.elementRef.nativeElement;
    this.renderer.removeClass(node, 'dsna-flash');
    // Force a reflow so re-adding the class restarts the animation.
    void node.offsetWidth;
    this.renderer.addClass(node, 'dsna-flash');

    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.renderer.removeClass(node, 'dsna-flash'), 760);
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }
}
