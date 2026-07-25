import { Injectable, QueryList, ElementRef, Renderer2, RendererFactory2 } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TransitionService {
  // observer options
  rootMargin: string = '-96px';
  threshold: number = 0;

  private _observer: IntersectionObserver | null = null;
  private _renderer: Renderer2;

  constructor(private _rendererFactory: RendererFactory2) {
    this._renderer = this._rendererFactory.createRenderer(null, null);
  }

  // create observer
  createObserver() {
    const options = {
      root: null, // parent element that is being scrolled, default is document
      rootMargin: this.rootMargin,
      threshold: this.threshold
    };

    this._observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if(entry.isIntersecting && entry.intersectionRatio >= this.threshold) {
          this._renderer.addClass(entry.target, 'in-view');
        } else {
          this._renderer.removeClass(entry.target, 'in-view');
        }
      });
    }, options);
  }

  // start observing
  startObserving(refs: QueryList<ElementRef>) {
    refs.forEach(ref => this._observer?.observe(ref.nativeElement))
  }

  // stop observing
  stopObserving() {
    if (this._observer) {
      this._observer.disconnect();
      this._observer = null;
    }
  }
}