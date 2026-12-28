import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { AuthStore } from './services/auth-store';
import { SeoService } from './services/seo';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the shared header and footer', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header')).toBeTruthy();
    expect(compiled.querySelector('app-footer')).toBeTruthy();
    expect(compiled.querySelectorAll('.footer-socials a')).toHaveLength(2);
    expect(compiled.querySelector('.footer-socials a[aria-label="Vipers FC on Instagram"]')?.getAttribute('href'))
      .toContain('instagram.com/vipersfc_udt');
    expect(compiled.querySelector('.footer-socials a[aria-label="Vipers FC on Facebook"]')?.getAttribute('href'))
      .toContain('facebook.com/share/18xx6BsiAr');
  });

  it('should set route-specific SEO descriptions and hide member pages from indexing', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    TestBed.inject(SeoService);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/about');
    expect(document.title).toBe('About Vipers FC | Our Club');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content'))
      .toContain('football coaching at VAV International School');
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content'))
      .toContain('index, follow');

    await router.navigateByUrl('/contact');
    expect(document.title).toBe('Contact Vipers FC | Get in Touch');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content'))
      .toContain('official Instagram and Facebook pages');

    await router.navigateByUrl('/profile');
    expect(document.title).toBe('Member Profile | Vipers FC');
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content'))
      .toBe('noindex, nofollow');
  });

  it('should navigate to a component for each menu page', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    const pages = [
      ['/', '.home-page'],
      ['/about', '.about-story'],
      ['/contact', '.contact-layout'],
      ['/squad', '.squad-page-grid'],
      ['/fixtures', '.schedule-list'],
      ['/results', '.result-row'],
      ['/news', '.news-page-grid'],
      ['/gallery', '.gallery-page-grid'],
      ['/login', '.auth-card'],
      ['/signup', '.auth-card'],
      ['/profile', '.profile-page'],
    ];

    for (const [path, selector] of pages) {
      await router.navigateByUrl(path);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector(selector)).toBeTruthy();
    }
  });

  it('should open the Squad page when a Home player card is clicked', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const playerCard = compiled.querySelector<HTMLAnchorElement>('.player-card');
    expect(playerCard?.getAttribute('href')).toBe('/squad');
    playerCard?.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(router.url).toBe('/squad');
    expect(compiled.querySelector('.squad-page-grid')).toBeTruthy();
  });

  it('should explain Vipers FC coaching and player opportunities on Home and About', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/');
    fixture.detectChanges();
    const home = fixture.nativeElement as HTMLElement;
    expect(home.querySelector('.training-section')?.textContent).toContain('boys and girls aged 8+');
    expect(home.querySelector('.training-section')?.textContent).toContain('AIFF and AFC licensed coaches');
    expect(home.querySelector('.training-section')?.textContent).toContain('Government school concession');
    expect(home.querySelector('.training-details .training-location-link')?.getAttribute('href'))
      .toBe('https://maps.app.goo.gl/umUWwtMqWh19Kgjb6');
    const homeLocationLink = home.querySelector<HTMLAnchorElement>('.training-details .training-location-link');
    expect(homeLocationLink?.textContent).toContain('VAV International School');
    expect(homeLocationLink?.querySelector('svg')).toBeTruthy();
    expect(homeLocationLink?.firstElementChild?.tagName).toBe('svg');

    await router.navigateByUrl('/about');
    fixture.detectChanges();
    const about = fixture.nativeElement as HTMLElement;
    expect(about.querySelector('.about-program-grid')?.textContent).toContain('SDAT Sports Hostel selection');
    expect(about.querySelector('.about-program-facts')?.textContent).toContain('Monday to Saturday');
    expect(about.querySelector('.about-concession')?.textContent).toContain('50% concession');
    const aboutLocationLink = about.querySelector<HTMLAnchorElement>(
      '.about-program-facts .training-location-link',
    );
    expect(aboutLocationLink?.getAttribute('href'))
      .toBe('https://maps.app.goo.gl/umUWwtMqWh19Kgjb6');
    expect(aboutLocationLink?.textContent).toContain('VAV International School');
    expect(aboutLocationLink?.firstElementChild?.tagName).toBe('svg');
    expect(about.querySelector('.about-program-cta')?.getAttribute('href')).toBe('/contact');
  });

  it('should show the club email and official social channels on the contact page', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/contact');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.main-nav a[href="/contact"]')?.textContent?.trim()).toBe('Contact');
    expect(compiled.querySelector('.contact-email-link')?.getAttribute('href')).toBe('mailto:hello@vipersfc.com');
    expect(compiled.querySelector('.contact-social-link[aria-label="Vipers FC on Instagram"]')?.getAttribute('href'))
      .toContain('instagram.com/vipersfc_udt');
    expect(compiled.querySelector('.contact-social-link[aria-label="Vipers FC on Facebook"]')?.getAttribute('href'))
      .toContain('facebook.com/share/18xx6BsiAr');
    expect(compiled.querySelector('.contact-location-link')?.getAttribute('href'))
      .toBe('https://maps.app.goo.gl/umUWwtMqWh19Kgjb6');
    expect(compiled.querySelector('input[name="name"]')?.hasAttribute('required')).toBe(true);
    expect(compiled.querySelector('input[name="email"]')?.getAttribute('type')).toBe('email');
    expect(compiled.querySelector('textarea[name="message"]')?.hasAttribute('required')).toBe(true);
    expect(compiled.querySelector('.contact-form-submit small')?.textContent)
      .toContain('not sent automatically');
  });

  it('should filter squad categories and show the selected player in the formation', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/squad');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const ageFilters = Array.from(compiled.querySelectorAll<HTMLButtonElement>(
      '.squad-filter-group--ages .squad-filter',
    ));
    expect(ageFilters.map((button) => button.textContent?.trim())).toEqual([
      'Under 14',
      'Under 17',
      'Under 21',
      'Above 21',
    ]);

    ageFilters[0].click();
    fixture.detectChanges();
    expect(compiled.querySelector('.squad-empty')?.textContent).toContain('roster for this category has not been added');
    expect(compiled.querySelector('.squad-page-grid')).toBeNull();

    ageFilters[3].click();
    fixture.detectChanges();
    const arjunCard = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.squad-member'))
      .find((button) => button.textContent?.includes('Arjun R'));
    expect(arjunCard).toBeTruthy();
    arjunCard?.click();
    fixture.detectChanges();

    expect(compiled.querySelector('.selected-player-profile h2')?.textContent).toContain('Arjun R');
    expect(compiled.querySelector('.selected-player-details')?.textContent).toContain('Central midfielder');
    const personalColumns = Array.from(compiled.querySelectorAll('.player-personal-column'));
    expect(personalColumns).toHaveLength(2);
    expect(personalColumns[0]?.textContent).toContain('Date of birth');
    expect(personalColumns[0]?.textContent).toContain('Age');
    expect(personalColumns[1]?.textContent).toContain('Height');
    expect(personalColumns[1]?.textContent).toContain('Weight');
    expect(compiled.querySelector('.player-personal-columns')?.textContent).toContain('Not provided');
    expect(compiled.querySelectorAll('.pitch-slot--active')).toHaveLength(1);
    expect(compiled.querySelector('.pitch-slot--active')?.textContent).toContain('Arjun R');
    expect(compiled.querySelectorAll('.pitch-slot-label')).toHaveLength(10);

    const womenFilter = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.squad-filter'))
      .find((button) => button.textContent?.trim() === 'Women');
    womenFilter?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.selected-player-section')).toBeNull();
    expect(compiled.querySelector('.squad-empty')?.textContent).toContain('Women');
  });

  it('should show coaching staff, including Kishore in his player and coach roles', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/squad');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.coach-card')).toHaveLength(2);
    expect(compiled.querySelector('.coaching-staff')?.textContent).toContain('P Kathiravan');
    expect(compiled.querySelector('.coaching-staff')?.textContent).toContain('Head Coach');
    const kishoreCoach = Array.from(compiled.querySelectorAll('.coach-card'))
      .find((card) => card.textContent?.includes('Kishore C'));
    expect(kishoreCoach?.textContent).toContain('Goalkeeper Coach');
    const headCoach = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.coach-card'))
      .find((card) => card.textContent?.includes('P Kathiravan'));
    headCoach?.click();
    fixture.detectChanges();
    expect(headCoach?.getAttribute('aria-expanded')).toBe('true');
    expect(compiled.querySelector('.selected-coach-description')?.textContent)
      .toContain('Leads the Vipers FC coaching program');
    expect(compiled.querySelector('.selected-coach-info')?.textContent).toContain('Player development');

    const kishoreCoachButton = Array.from(compiled.querySelectorAll<HTMLButtonElement>('.coach-card'))
      .find((card) => card.textContent?.includes('Kishore C'));
    kishoreCoachButton?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.selected-coach-description')?.textContent)
      .toContain('to support the club’s goalkeepers');
    expect(compiled.querySelector('.selected-coach-info')?.textContent).toContain('Goalkeeping fundamentals');
    expect(compiled.querySelector('.selected-coach-player-role')?.textContent)
      .toContain('Also a Men’s squad player · Forward');
    kishoreCoachButton?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.selected-coach-section')).toBeNull();

    compiled.querySelector<HTMLButtonElement>('.squad-filter-group--ages .squad-filter')?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.squad-empty')).toBeTruthy();
    expect(compiled.querySelectorAll('.coach-card')).toHaveLength(2);
  });

  it('should require football player and emergency contact details in the profile', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    TestBed.inject(AuthStore).createDemoProfile({
      firstName: 'Test',
      lastName: 'Player',
      email: 'test@example.com',
    });
    await TestBed.inject(Router).navigateByUrl('/profile');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.player-details-grid [required]')).toHaveLength(7);
    expect(compiled.querySelector('#player-details-heading')?.textContent).toContain('Football player details');
    expect(compiled.querySelector('input[name="phoneNumber"]')?.getAttribute('pattern')).toBe('[6-9][0-9]{9}');
    expect(compiled.querySelectorAll('.phone-input > span')[0]?.textContent).toBe('+91');
    TestBed.inject(AuthStore).logout();
  });

  it('should toggle the navigation menu', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const menuToggle = compiled.querySelector('.menu-toggle') as HTMLButtonElement;

    menuToggle.click();
    fixture.detectChanges();

    expect(menuToggle.getAttribute('aria-expanded')).toBe('true');
    expect(compiled.querySelector('.main-nav')?.classList).toContain('main-nav--open');
  });
});
