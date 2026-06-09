import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GifSideMenuHeader } from "../side-menu-header/gif-side-menu-header";
import { GifSideMenuOptions } from "../side-menu-options/gif-side-menu-options";

@Component({
  selector: 'gif-side-menu',
  imports: [GifSideMenuHeader, GifSideMenuOptions],
  templateUrl: './gif-side-menu.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GifSideMenu {}
