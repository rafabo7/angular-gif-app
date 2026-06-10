import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '@env/environment';
import type { GiphyResponse } from '../interfaces/giphy.interface';
import { Gif } from '../interfaces/gif.interface';
import { GifMapper } from '../mapper/gif.mapper';

@Injectable({providedIn: 'root'})
export class GifService {
  constructor() {

    this.loadTrendingGif()

  }

  private http = inject(HttpClient)
  trendingGif = signal<Gif[]>([])

  loadTrendingGif() {
    this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/trending`, {
      params: {
        api_key: environment.giphyApiKey,
        limit: 20
      }
    }).subscribe( (res) => {
      const gifs = GifMapper.giphyResponseMapper(res.data)
      this.trendingGif.set( gifs )
      console.log({gifs});

    } )
  }

}
