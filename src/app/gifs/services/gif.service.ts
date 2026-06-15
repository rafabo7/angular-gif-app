import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { environment } from '@env/environment';
import type { GiphyResponse } from '../interfaces/giphy.interface';
import { Gif } from '../interfaces/gif.interface';
import { GifMapper } from '../mapper/gif.mapper';
import { map, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class GifService {
  constructor() {

    this.loadTrendingGif()

  }

  private http = inject(HttpClient)
  trendingGif = signal<Gif[]>([])

  trendingGifLoading = signal(false)

  private trendingPage = signal(0)

  searchHistory = signal<Record<string, Gif[]>>(this.loadHistoryFromLocalStorage())
  historyKeys = computed(() => Object.keys(this.searchHistory()))

  gifGroupMasonry = computed<Gif[][]>(() => {
    const groups = []
    for (let i = 0; i < this.trendingGif().length; i += 3) {
      groups.push(this.trendingGif().slice(i, i + 3))
    }


    return groups


  })

  loadTrendingGif() {

    if (this.trendingGifLoading()) return
    this.trendingGifLoading.set(true)

    this.http
      .get<GiphyResponse>(`${environment.giphyUrl}/gifs/trending`, {
        params: {
          api_key: environment.giphyApiKey,
          limit: 20,
          offset: this.trendingPage() * 20
        }
      }).subscribe((res) => {
        const gifs = GifMapper.giphyResponseMapper(res.data)
        this.trendingGif.update( current => [...current, ...gifs ])
        this.trendingGifLoading.set(false)
        this.trendingPage.update( currentPage => currentPage+1 )

      })
  }


  // RXJS (Reactive Extension for Javascript) is a common practice when working with http in Angular
  // It allows to perform async data and event in a declarative way
  // In this example, pipe() operator allow us concatenate multiple operations with the response data,
  // This functions separated by comas are executed sequentially, and each one gets the prior returned value as argument.
  // The most common ones are map, filter (similar to js), switchMap, mergeMap and debounceTime
  searchGifs(query: string) {
    return this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/search`, {
      params: {
        api_key: environment.giphyApiKey,
        q: query,
        limit: 20
      }
    }).pipe(
      map(res => GifMapper.giphyResponseMapper(res.data)),
      // TODO history
      tap(items => {
        this.searchHistory.update(current => ({
          ...current,
          [query.toLowerCase()]: items
        }))
      })
    )
  }

  getHistoryGif(query: string): Gif[] {
    return this.searchHistory()[query] ?? []
  }

  saveHistoryToLocalStorage = effect(() => {
    localStorage.setItem('history', JSON.stringify(this.searchHistory()))
  })

  loadHistoryFromLocalStorage() {
    const history = localStorage.getItem('history') ?? '{}'
    return history ? JSON.parse(history) : {}
  }

}
