import { Component } from '@angular/core';

interface MatchResult {
  date: string;
  opponent: string;
  score: string;
  competition: string;
  outcome: 'WIN' | 'DRAW' | 'LOSS';
}

@Component({
  selector: 'app-results-page',
  template: `
    <section class="inner-page">
      <header class="page-heading">
        <p class="section-kicker">The season so far</p>
        <h1>Match <em>results</em></h1>
        <p>Every result is part of our story. Here’s the latest from the pitch.</p>
      </header>
      <div class="schedule-list">
        @for (result of results; track result.date + result.opponent) {
          <article class="schedule-row result-row">
            <div class="schedule-date"><strong>{{ result.date }}</strong><span>{{ result.competition }}</span></div>
            <div class="schedule-teams"><span class="mini-crest"><span>V</span></span><strong>Vipers FC</strong><span class="score">{{ result.score }}</span><strong>{{ result.opponent }}</strong></div>
            <span class="outcome" [class.outcome--loss]="result.outcome === 'LOSS'" [class.outcome--draw]="result.outcome === 'DRAW'">{{ result.outcome }}</span>
          </article>
        }
      </div>
    </section>
  `,
})
export class ResultsPage {
  protected readonly results: MatchResult[] = [
    { date: '21 DEC 2026', opponent: 'Hillcrest FC', score: '2 - 1', competition: 'League Match', outcome: 'WIN' },
    { date: '14 DEC 2026', opponent: 'Riverside FC', score: '1 - 1', competition: 'League Match', outcome: 'DRAW' },
    { date: '07 DEC 2026', opponent: 'Northside Athletic', score: '0 - 2', competition: 'Cup · Quarter-final', outcome: 'LOSS' },
  ];
}
