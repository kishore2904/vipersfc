import { Routes } from '@angular/router';
import { AboutPage } from './pages/about/about';
import { ContactPage } from './pages/contact/contact';
import { FixturesPage } from './pages/fixtures/fixtures';
import { GalleryPage } from './pages/gallery/gallery';
import { HomePage } from './pages/home/home';
import { LoginPage } from './pages/login/login';
import { NewsPage } from './pages/news/news';
import { ProfilePage } from './pages/profile/profile';
import { ResultsPage } from './pages/results/results';
import { SignupPage } from './pages/signup/signup';
import { SquadPage } from './pages/squad/squad';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
    title: 'Vipers FC | Home',
    data: {
      description:
        'Discover Vipers FC football coaching at VAV International School for boys and girls aged 8+, with licensed coaches, skills and fitness training, match exposure, and government-school concessions.',
    },
  },
  {
    path: 'about',
    component: AboutPage,
    title: 'About Vipers FC | Our Club',
    data: {
      description:
        'Learn about Vipers FC football coaching at VAV International School for boys and girls aged 8+, led by licensed coaches with match and tournament opportunities.',
    },
  },
  {
    path: 'contact',
    component: ContactPage,
    title: 'Contact Vipers FC | Get in Touch',
    data: {
      description:
        'Contact Vipers FC by email or connect with the club on its official Instagram and Facebook pages.',
    },
  },
  {
    path: 'squad',
    component: SquadPage,
    title: 'Vipers FC Squad | Players and Positions',
    data: {
      description:
        'Meet the Vipers FC players and explore the team’s forwards, midfielders, defenders, and goalkeeper.',
    },
  },
  {
    path: 'fixtures',
    component: FixturesPage,
    title: 'Vipers FC Fixtures | Upcoming Matches',
    data: {
      description:
        'See upcoming Vipers FC league and cup fixtures, match dates, kickoff times, opponents, and venues.',
    },
  },
  {
    path: 'results',
    component: ResultsPage,
    title: 'Vipers FC Results | Match Scores',
    data: {
      description:
        'Follow Vipers FC match results, scores, and competition outcomes from the current season.',
    },
  },
  {
    path: 'news',
    component: NewsPage,
    title: 'Vipers FC News | Club Updates',
    data: {
      description:
        'Read the latest Vipers FC club announcements, match reports, team updates, and community news.',
    },
  },
  {
    path: 'gallery',
    component: GalleryPage,
    title: 'Vipers FC Gallery | Club Photos',
    data: {
      description:
        'View Vipers FC football photos and moments from matches, training, and the club community.',
    },
  },
  {
    path: 'login',
    component: LoginPage,
    title: 'Login | Vipers FC Member Portal',
    data: {
      description: 'Log in to your Vipers FC member account.',
      robots: 'noindex, nofollow',
    },
  },
  {
    path: 'signup',
    component: SignupPage,
    title: 'Sign Up | Vipers FC Member Portal',
    data: {
      description: 'Create a Vipers FC member profile.',
      robots: 'noindex, nofollow',
    },
  },
  {
    path: 'profile',
    component: ProfilePage,
    title: 'Member Profile | Vipers FC',
    data: {
      description: 'Manage your Vipers FC member and player profile details.',
      robots: 'noindex, nofollow',
    },
  },
  { path: '**', redirectTo: '' },
];
