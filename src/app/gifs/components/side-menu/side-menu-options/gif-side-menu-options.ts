import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { GifService } from '../../../services/gif.service';

interface MenuOption {
  label: string
  sublabel: string
  route: string
  icon: string

}

@Component({
  selector: 'gif-side-menu-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './gif-side-menu-options.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GifSideMenuOptions {

  menuOption: MenuOption[] = [
    {
      label: 'Trending',
      sublabel: 'Popular gifs',
      route: '/dashboard/trending',
      icon: 'fa-solid fa-chart-line'
    },
    {
      label: 'Search',
      sublabel: 'Browse gifs',
      route: '/dashboard/search',
      icon: 'fa-solid fa-magnifying-glass'
    }
  ]

  gifService = inject(GifService)



}
