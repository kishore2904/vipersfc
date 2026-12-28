import { Component } from '@angular/core';

@Component({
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
    </section>
  `,
})
export class AboutPage {}
