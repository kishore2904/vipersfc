import { afterNextRender, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthStore } from '../../services/auth-store';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-header',
  templateUrl: './header.html',
})
export class Header {
  protected readonly auth = inject(AuthStore);
  protected readonly menuOpen = signal(false);

  constructor() {
    afterNextRender(() => this.auth.restoreSession());
  }
}
