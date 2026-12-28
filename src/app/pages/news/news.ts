import { Component } from '@angular/core';

interface NewsStory {
  category: string;
  title: string;
  date: string;
  image: string;
  alt: string;
}

@Component({
  selector: 'app-news-page',
  template: `
    <section class="inner-page">
      <header class="page-heading">
        <p class="section-kicker">From the club</p>
        <h1>Latest <em>news</em></h1>
        <p>Updates, announcements, and stories from Vipers FC.</p>
      </header>
      <div class="news-page-grid">
        @for (story of stories; track story.title) {
          <article class="news-card">
            <img [src]="story.image" [alt]="story.alt" loading="lazy">
            <div class="news-card-copy">
              <span class="tag">{{ story.category }}</span>
              <h2>{{ story.title }}</h2>
              <time>{{ story.date }}</time>
            </div>
          </article>
        }
      </div>
    </section>
  `,
})
export class NewsPage {
  protected readonly stories: NewsStory[] = [
    {
      category: 'Club news',
      title: 'Vipers FC Begin Pre-Season Training for 2027 Campaign',
      date: '28 Dec 2026',
      image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=85',
      alt: 'Football supporters filling a stadium',
    },
    {
      category: 'Matchday',
      title: 'A Big Three Points at Vipers Ground',
      date: '21 Dec 2026',
      image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=800&q=85',
      alt: 'Football players competing on the pitch',
    },
    {
      category: 'Community',
      title: 'The Team Comes Together for a Festive Kickabout',
      date: '16 Dec 2026',
      image: 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=800&q=85',
      alt: 'Football equipment ready for a team training session',
    },
  ];
}
