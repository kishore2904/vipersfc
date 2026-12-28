import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-page',
  template: `
    <section class="inner-page">
      <header class="page-heading">
        <p class="section-kicker">Contact · Vipers FC</p>
        <h1>Get in <em>touch.</em></h1>
        <p>Have a question for the club? Reach out through one of our official channels.</p>
      </header>

      <div class="contact-layout">
        <article class="contact-email-card">
          <span class="contact-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M3 6.5 12 13l9-6.5M4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11A1.5 1.5 0 0 1 4.5 5Z" />
            </svg>
          </span>
          <p class="section-kicker">Club enquiries</p>
          <h2>Send us an email</h2>
          <p>For general questions and club enquiries, email the Vipers FC team.</p>
          <a class="contact-email-link" href="mailto:hello@vipersfc.com">hello@vipersfc.com</a>
          <a class="contact-email-action" href="mailto:hello@vipersfc.com">Email the club <span aria-hidden="true">↗</span></a>
        </article>

        <section class="contact-social-panel" aria-labelledby="contact-social-heading">
          <p class="section-kicker">Keep in touch</p>
          <h2 id="contact-social-heading">Find us on social</h2>
          <p>Follow the club and send us a message on our official social channels.</p>
          <div class="contact-social-links">
            <a
              class="contact-social-link"
              href="https://www.instagram.com/vipersfc_udt?avpt=MXVyaXdqaWZqOWs3bA%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vipers FC on Instagram"
            >
              <span class="contact-social-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="3" width="18" height="18" rx="5"></rect>
                  <circle cx="12" cy="12" r="4"></circle>
                  <circle class="social-icon-dot" cx="17.5" cy="6.5" r="1"></circle>
                </svg>
              </span>
              <span><strong>Instagram</strong><small>Follow or message the club</small></span>
              <span class="contact-social-arrow" aria-hidden="true">↗</span>
            </a>
            <a
              class="contact-social-link"
              href="https://www.facebook.com/share/18xx6BsiAr/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vipers FC on Facebook"
            >
              <span class="contact-social-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z"></path>
                </svg>
              </span>
              <span><strong>Facebook</strong><small>Follow or message the club</small></span>
              <span class="contact-social-arrow" aria-hidden="true">↗</span>
            </a>
            <a
              class="contact-social-link contact-location-link"
              href="https://maps.app.goo.gl/umUWwtMqWh19Kgjb6"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open VAV International School on Google Maps"
            >
              <span class="contact-social-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"></path>
                  <circle cx="12" cy="10" r="2.5"></circle>
                </svg>
              </span>
              <span><strong>Training location</strong><small>VAV International School · Open in Google Maps</small></span>
              <span class="contact-social-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </div>

      <section class="contact-form-panel" aria-labelledby="contact-form-heading">
        <div>
          <p class="section-kicker">Write to the club</p>
          <h2 id="contact-form-heading">Send an enquiry</h2>
          <p>Fill in the details and we’ll prepare an email for you to review and send.</p>
        </div>
        <form class="contact-form" (submit)="openEmailDraft($event)">
          <div class="contact-form-row">
            <label>
              Your name
              <input name="name" type="text" autocomplete="name" required>
            </label>
            <label>
              Your email
              <input name="email" type="email" autocomplete="email" required>
            </label>
          </div>
          <label>
            Message
            <textarea name="message" rows="5" required></textarea>
          </label>
          <div class="contact-form-submit">
            <button type="submit">Continue to email <span aria-hidden="true">↗</span></button>
            <small>Opens your email app; your message is not sent automatically.</small>
          </div>
        </form>
      </section>
    </section>
  `,
})
export class ContactPage {
  protected openEmailDraft(event: Event): void {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement)) {
      throw new Error('Contact enquiry submit event did not originate from a form.');
    }

    const formData = new FormData(form);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    const subject = encodeURIComponent(`Vipers FC website enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:hello@vipersfc.com?subject=${subject}&body=${body}`;
  }
}
