import { Component } from '@angular/core';

interface Fixture {
  date: string;
  time: string;
  opponent: string;
  competition: string;
  venue: string;
}

@Component({
  selector: 'app-fixtures-page',
  template: `
    <section class="inner-page">
      <header class="page-heading">
        <p class="section-kicker">Be there for the next one</p>
        <h1>Upcoming <em>fixtures</em></h1>
        <p>Every match is another chance to stand together.</p>
      </header>
      <div class="schedule-list">
        @for (fixture of fixtures; track fixture.date + fixture.opponent) {
          <article class="schedule-row">
            <div class="schedule-date"><strong>{{ fixture.date }}</strong><span>{{ fixture.time }}</span></div>
            <div class="schedule-teams"><span class="mini-crest"><span>V</span></span><strong>Vipers FC</strong><span class="versus">VS</span><strong>{{ fixture.opponent }}</strong></div>
            <div class="schedule-meta"><span>{{ fixture.competition }}</span><small>{{ fixture.venue }}</small></div>
          </article>
        }
      </div>
    </section>
  `,
})
export class FixturesPage {
  protected readonly fixtures: Fixture[] = [
    { date: '04 JAN 2027', time: '4:30 PM', opponent: 'Riverside FC', competition: 'League Match', venue: 'Vipers Ground' },
    { date: '11 JAN 2027', time: '3:00 PM', opponent: 'Eastfield United', competition: 'League Match', venue: 'Eastfield Park' },
    { date: '18 JAN 2027', time: '5:00 PM', opponent: 'Westbridge FC', competition: 'Cup · Round 1', venue: 'Vipers Ground' },
  ];
}
