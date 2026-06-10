import { Gif } from "../interfaces/gif.interface";
import { GiphyItem, GiphyResponse } from "../interfaces/giphy.interface";

export class GifMapper {
  static giphyItemMapper(giphyItem: GiphyItem): Gif {
    return {
      id: giphyItem.id,
      title: giphyItem.title,
      url: giphyItem.images.original.url
    }
  }

  static giphyResponseMapper(giphyResponse: GiphyItem[]): Gif[] {
    return giphyResponse.map(this.giphyItemMapper)
  }



}
