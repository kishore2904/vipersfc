import { Component } from '@angular/core';

interface SquadMember {
  number: string;
  name: string;
  position: string;
  initials: string;
}

@Component({
  selector: 'app-squad-page',
  template: `
    <section class="inner-page">
      <header class="page-heading page-heading--row">
        <div>
          <p class="section-kicker">The team · 2026/27</p>
          <h1>Meet the <em>squad</em></h1>
          <p>A talented and united squad, ready for every challenge.</p>
        </div>
        <span class="squad-count">04 <small>PLAYERS</small></span>
      </header>
      <div class="squad-page-grid">
        @for (player of players; track player.number) {
          <article class="squad-member">
            <span class="squad-number">{{ player.number }}</span>
            <span class="avatar" [class.avatar--keeper]="player.position === 'Goalkeeper'" aria-hidden="true">{{ player.initials }}</span>
            <h2>{{ player.name }}</h2>
            <p>{{ player.position }}</p>
          </article>
        }
      </div>
    </section>
  `,
})
export class SquadPage {
  protected readonly players: SquadMember[] = [
    { number: '10', name: 'Kishore C', position: 'Forward', initials: 'KC' },
    { number: '8', name: 'Arjun R', position: 'Midfielder', initials: 'AR' },
    { number: '4', name: 'Vishnu P', position: 'Defender', initials: 'VP' },
    { number: '1', name: 'Nithin S', position: 'Goalkeeper', initials: 'NS' },
  ];
}
