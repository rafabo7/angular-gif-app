import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { GifService } from '../../services/gif.service';
import { GifList } from "../../components/gif-list/gif-list";
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-gif-history-page',
  imports: [GifList, TitleCasePipe],
  templateUrl: './gif-history-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class GifHistoryPage {
  // ActivatedRoute.params return an Observable, which emits values related to url, when the url changes, it needs .subscribe()
  // or, a modern alternative, toSignal() method takes any observable and returns a signal

  // query = inject(ActivatedRoute).params.subscribe( (params) => {console.log(params.query);}
  // )

  gifService = inject(GifService)

  query = toSignal(
    inject(ActivatedRoute).params.pipe(
      map(params => params['query'] ?? '')
    ))

  gifs = computed( () => this.gifService.getHistoryGif(this.query()) )




}
