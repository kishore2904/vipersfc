import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Player {
  number: string;
  name: string;
  position: string;
  initials: string;
}

interface GalleryImage {
  alt: string;
  url: string;
}

@Component({
  imports: [RouterLink],
  selector: 'app-home-page',
  templateUrl: './home.html',
})
export class HomePage {
  protected readonly players: Player[] = [
    { number: '10', name: 'Kishore C', position: 'Forward', initials: 'KC' },
    { number: '8', name: 'Arjun R', position: 'Midfielder', initials: 'AR' },
    { number: '4', name: 'Vishnu P', position: 'Defender', initials: 'VP' },
    { number: '1', name: 'Nithin S', position: 'Goalkeeper', initials: 'NS' },
  ];

  protected readonly gallery: GalleryImage[] = [
    {
      alt: 'Supporters celebrating a goal',
      url: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=440&h=300&q=85',
    },
    {
      alt: 'The team huddles before kickoff',
      url: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=440&h=300&q=85',
    },
    {
      alt: 'Football boots and ball ready for training',
      url: 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=440&h=300&q=85',
    },
    {
      alt: 'Football on a green pitch',
      url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=440&h=300&q=85',
    },
  ];
}
