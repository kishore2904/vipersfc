import { Component } from '@angular/core';

interface GalleryPhoto {
  alt: string;
  url: string;
}

@Component({
  selector: 'app-gallery-page',
  template: `
    <section class="inner-page">
      <header class="page-heading">
        <p class="section-kicker">The moments we share</p>
        <h1>Club <em>gallery</em></h1>
        <p>A few snapshots from around the Vipers FC family.</p>
      </header>
      <div class="gallery-page-grid">
        @for (photo of photos; track photo.alt) {
          <a class="gallery-page-photo" [href]="photo.url" target="_blank" rel="noreferrer" [attr.aria-label]="'Open photo: ' + photo.alt">
            <img [src]="photo.url" [alt]="photo.alt" loading="lazy">
          </a>
        }
      </div>
    </section>
  `,
})
export class GalleryPage {
  protected readonly photos: GalleryPhoto[] = [
    {
      alt: 'Supporters filling a football stadium',
      url: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1000&q=85',
    },
    {
      alt: 'Footballers in action during a match',
      url: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1000&q=85',
    },
    {
      alt: 'Football equipment ready for training',
      url: 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=1000&q=85',
    },
    {
      alt: 'A green football pitch',
      url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1000&q=85',
    },
  ];
}
