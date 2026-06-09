import { ChangeDetectionStrategy, Component } from '@angular/core';
import { environment } from '@env/environment';

@Component({
  selector: 'gif-side-menu-header',
  imports: [],
  templateUrl: './gif-side-menu-header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GifSideMenuHeader {
  envs = environment
}
