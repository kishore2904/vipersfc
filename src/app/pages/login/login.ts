import { Component } from '@angular/core';

@Component({
  selector: 'app-login-page',
  template: `
    <section class="inner-page access-page">
      <div class="access-card">
        <span class="crest crest--large access-crest" aria-hidden="true"><span>V</span></span>
        <p class="section-kicker">Vipers FC members</p>
        <h1>Login <em>/ Sign up</em></h1>
        <p>Member access is being prepared. Contact the club if you need help with your account.</p>
        <a class="button button--gold" href="mailto:hello@vipersfc.com?subject=Vipers%20FC%20member%20access">Contact the club</a>
      </div>
    </section>
  `,
})
export class LoginPage {}
