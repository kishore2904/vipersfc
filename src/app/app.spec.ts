import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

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
  });

  it('should navigate to a component for each menu page', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    const pages = [
      ['/', '.home-page'],
      ['/about', '.about-story'],
      ['/squad', '.squad-page-grid'],
      ['/fixtures', '.schedule-list'],
      ['/results', '.result-row'],
      ['/news', '.news-page-grid'],
      ['/gallery', '.gallery-page-grid'],
    ];

    for (const [path, selector] of pages) {
      await router.navigateByUrl(path);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector(selector)).toBeTruthy();
    }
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
