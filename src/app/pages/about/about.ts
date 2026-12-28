import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-about-page',
  template: `
    <section class="inner-page">
      <header class="page-heading">
        <p class="section-kicker">Since 2020 · Built together</p>
        <h1>More than a club.<br><em>A family.</em></h1>
        <p>Vipers FC is built on passion, discipline, and the belief that we are stronger together.</p>
      </header>
      <div class="about-layout">
        <article class="about-story">
          <span class="page-mark">OUR STORY</span>
          <h2>One team. One purpose.</h2>
          <p>Founded in 2020, Vipers FC brings players and supporters together through a shared love of football. Every training session, every match, and every challenge is an opportunity to grow as a team.</p>
          <p>We play with heart, respect the game, and make room for everyone who wants to be part of the journey.</p>
        </article>
        <div class="values-grid">
          <article class="info-card"><span>01</span><h3>Unity</h3><p>We move forward as one team, on and off the pitch.</p></article>
          <article class="info-card"><span>02</span><h3>Discipline</h3><p>We bring focus, effort, and respect to every match.</p></article>
          <article class="info-card"><span>03</span><h3>Passion</h3><p>We play with purpose and love for the game.</p></article>
        </div>
      </div>

      <section class="about-program" aria-labelledby="about-program-heading">
        <header class="about-program-heading">
          <p class="section-kicker">Football player development</p>
          <h2 id="about-program-heading">Training for every stage of the game</h2>
          <p>Vipers FC offers structured football coaching for boys and girls aged 8 and above at VAV International School.</p>
        </header>

        <div class="about-program-grid">
          <article class="about-program-card">
            <span>01</span>
            <h3>Licensed coaching</h3>
            <p>Professional coaching by AIFF and AFC licensed coaches, with sessions for boys and girls.</p>
          </article>
          <article class="about-program-card">
            <span>02</span>
            <h3>Skills, tactics and fitness</h3>
            <p>Training covers dribbling, passing, football fundamentals, tactical skills, fitness, small-sided games and fun games for kids.</p>
          </article>
          <article class="about-program-card">
            <span>03</span>
            <h3>Matches and tournaments</h3>
            <p>Players get practice-match and tournament exposure, with opportunities to take part in district, state, national and international matches.</p>
          </article>
          <article class="about-program-card">
            <span>04</span>
            <h3>Pathways beyond the pitch</h3>
            <p>Players can learn about SDAT Sports Hostel selection and college sports-quota opportunities.</p>
          </article>
        </div>

        <dl class="about-program-facts">
          <div><dt>Age group</dt><dd>Boys and girls aged 8+</dd></div>
          <div>
            <dt>Location</dt>
            <dd>
              <a
                class="training-location-link"
                href="https://maps.app.goo.gl/umUWwtMqWh19Kgjb6"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open VAV International School on Google Maps"
                title="Open in Google Maps"
              >
                <svg class="training-location-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"></path>
                  <circle cx="12" cy="10" r="2.5"></circle>
                </svg>
                VAV International School
              </a>
            </dd>
          </div>
          <div><dt>Training days</dt><dd>Monday to Saturday</dd></div>
          <div><dt>Training times</dt><dd>6:00–7:30 am · 6:30–10:00 pm</dd></div>
        </dl>

        <aside class="about-concession">
          <div>
            <p class="section-kicker">Government school concession</p>
            <h3>More young players on the pitch</h3>
          </div>
          <p><strong>Girls:</strong> free coaching</p>
          <p><strong>Boys:</strong> 50% concession</p>
        </aside>

        <a class="button button--gold about-program-cta" routerLink="/contact">Ask about training <span aria-hidden="true">→</span></a>
      </section>
    </section>
  `,
})
export class AboutPage {}
