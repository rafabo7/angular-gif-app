import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ScrollStateService {

  private trendingScrollState = signal(0)

  setScrollState(scrollTop: number) {
    this.trendingScrollState.set(scrollTop)
  }

  getScrollState() {
    return this.trendingScrollState()
  }

}
