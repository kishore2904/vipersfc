import { DOCUMENT, inject, Injectable, REQUEST } from '@angular/core';
import { Meta, MetaDefinition, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

const DEFAULT_TITLE = 'Vipers FC | Official Football Club Website';
const DEFAULT_DESCRIPTION =
  'Visit the official Vipers FC website for team news, squad information, fixtures, and match results.';
const SOCIAL_IMAGE =
  'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=85';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly request = inject(REQUEST, { optional: true });
  private readonly router = inject(Router);
  private readonly title = inject(Title);

  constructor() {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.updateRouteMetadata());
    this.updateRouteMetadata();
  }

  private updateRouteMetadata(): void {
    let route = this.router.routerState.snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }

    const title = route.title ?? DEFAULT_TITLE;
    const description =
      typeof route.data['description'] === 'string'
        ? route.data['description']
        : DEFAULT_DESCRIPTION;
    const robots =
      typeof route.data['robots'] === 'string'
        ? route.data['robots']
        : 'index, follow, max-image-preview:large';
    const canonicalUrl = this.getCanonicalUrl();

    this.title.setTitle(title);
    const tags: MetaDefinition[] = [
      { name: 'description', content: description },
      { name: 'robots', content: robots },
      { property: 'og:site_name', content: 'Vipers FC' },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:image', content: SOCIAL_IMAGE },
      { property: 'og:image:alt', content: 'Vipers FC football stadium' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: SOCIAL_IMAGE },
    ];

    if (canonicalUrl) {
      tags.push({ property: 'og:url', content: canonicalUrl });
      this.updateCanonicalUrl(canonicalUrl);
    }

    for (const tag of tags) {
      this.meta.updateTag(tag);
    }
  }

  private getCanonicalUrl(): string | null {
    const currentUrl = this.request?.url ?? this.document.defaultView?.location.href;
    if (!currentUrl) {
      return null;
    }

    const url = new URL(currentUrl);
    if (
      !['http:', 'https:'].includes(url.protocol) ||
      ['localhost', '127.0.0.1', '::1'].includes(url.hostname)
    ) {
      return null;
    }

    url.search = '';
    url.hash = '';
    url.pathname = url.pathname.replace(/\/+$/, '') || '/';
    return url.toString();
  }

  private updateCanonicalUrl(url: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      this.document.head.append(link);
    }

    link.href = url;
  }
}
