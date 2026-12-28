import { Routes } from '@angular/router';
import { AboutPage } from './pages/about/about';
import { FixturesPage } from './pages/fixtures/fixtures';
import { GalleryPage } from './pages/gallery/gallery';
import { HomePage } from './pages/home/home';
import { LoginPage } from './pages/login/login';
import { NewsPage } from './pages/news/news';
import { ResultsPage } from './pages/results/results';
import { SquadPage } from './pages/squad/squad';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'Vipers FC | Home' },
  { path: 'about', component: AboutPage, title: 'Vipers FC | About' },
  { path: 'squad', component: SquadPage, title: 'Vipers FC | Squad' },
  { path: 'fixtures', component: FixturesPage, title: 'Vipers FC | Fixtures' },
  { path: 'results', component: ResultsPage, title: 'Vipers FC | Results' },
  { path: 'news', component: NewsPage, title: 'Vipers FC | News' },
  { path: 'gallery', component: GalleryPage, title: 'Vipers FC | Gallery' },
  { path: 'login', component: LoginPage, title: 'Vipers FC | Login / Sign up' },
  { path: '**', redirectTo: '' },
];
