import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, inject, OnDestroy, viewChild } from '@angular/core';
import { GifList } from "../../components/gif-list/gif-list";
import { GifService } from '../../services/gif.service';
import { ScrollStateService } from '../../services/scroll-state.service';



@Component({
  selector: 'app-trending-page',
  imports: [],
  templateUrl: './trending-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TrendingPage implements AfterViewInit, OnDestroy {

  gifService = inject(GifService)
  scrollStateService = inject(ScrollStateService)

  // viewChild() and viewChildren() saves references to DOM elements
  scrollDivRef = viewChild<ElementRef<HTMLDivElement>>('groupDiv')

  ngAfterViewInit(): void {
    const scrollDiv = this.scrollDivRef()?.nativeElement
    if ( !scrollDiv ) return
    scrollDiv.scrollTop = this.scrollStateService.getScrollState()
  }

  ngOnDestroy(): void {
    const scrollDiv = this.scrollDivRef()?.nativeElement
    if ( !scrollDiv ) return
    this.scrollStateService.setScrollState(scrollDiv.scrollTop)
  }

  onScroll(event: Event){
    const scrollDiv = this.scrollDivRef()?.nativeElement

    if ( !scrollDiv ) return

    const { scrollTop, scrollHeight, clientHeight } = scrollDiv

    const isAtBottom = scrollTop + clientHeight + 300 >= scrollHeight

    if ( isAtBottom ) {
      this.gifService.loadTrendingGif()
    }


  }


}
