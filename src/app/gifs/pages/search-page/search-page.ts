import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { GifList } from "../../components/gif-list/gif-list";
import { GifService } from '../../services/gif.service';
import { Gif } from '../../interfaces/gif.interface';

@Component({
  selector: 'app-search-page',
  imports: [GifList],
  templateUrl: './search-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class SearchPage {

  gifService = inject(GifService)
  gifs = signal<Gif[]>([])


  onSearch(query: string) {
    this.gifService.searchGifs(query).subscribe( res => {
      console.log(res);
      this.gifs.set( res )

    } )

  }
}
