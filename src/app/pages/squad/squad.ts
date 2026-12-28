import { Component, computed, signal } from '@angular/core';

type TeamCategory = 'Men' | 'Women';
type AgeCategory = 'u14' | 'u17' | 'u21' | 'above21';

interface SquadMember {
  id: string;
  number: string;
  name: string;
  position: string;
  initials: string;
  dateOfBirth: string | null;
  heightCm: number | null;
  weightKg: number | null;
  team: TeamCategory;
  ageCategory: AgeCategory;
  fieldSlot: string;
  fieldPosition: string;
  photoUrl?: string;
}

interface AgeGroup {
  id: AgeCategory;
  label: string;
  shortLabel: string;
}

interface FormationSlot {
  id: string;
  label: string;
  shortLabel: string;
  row: string;
  column: string;
}

interface Coach {
  name: string;
  role: string;
  initials: string;
  description: string;
  focusAreas: string[];
  squadRole?: string;
}

@Component({
  selector: 'app-squad-page',
  template: `
    <section class="inner-page">
      <header class="page-heading page-heading--row">
        <div>
          <p class="section-kicker">The team · 2026/27</p>
          <h1>Meet the <em>squad</em></h1>
          <p>Choose a team and age group to explore the Vipers FC squads.</p>
        </div>
        <span class="squad-count">{{ playerCount() }} <small>PLAYERS</small></span>
      </header>

      <section class="squad-filters" aria-label="Squad categories">
        <div class="squad-filter-group" role="group" aria-label="Team">
          <span>Team</span>
          @for (team of teams; track team) {
            <button
              class="squad-filter"
              type="button"
              [class.squad-filter--active]="selectedTeam() === team"
              [attr.aria-pressed]="selectedTeam() === team"
              (click)="selectTeam(team)"
            >{{ team }}</button>
          }
        </div>
        <div class="squad-filter-group squad-filter-group--ages" role="group" aria-label="Age group">
          <span>Age group</span>
          @for (group of ageGroups; track group.id) {
            <button
              class="squad-filter"
              type="button"
              [class.squad-filter--active]="selectedAge() === group.id"
              [attr.aria-pressed]="selectedAge() === group.id"
              (click)="selectAge(group.id)"
            >{{ group.label }}</button>
          }
        </div>
      </section>

      @if (players().length) {
        <div class="squad-page-grid">
          @for (player of players(); track player.id) {
            <button
              class="squad-member"
              type="button"
              [class.squad-member--selected]="selectedPlayer()?.id === player.id"
              [attr.aria-pressed]="selectedPlayer()?.id === player.id"
              (click)="selectPlayer(player)"
            >
              <span class="squad-number">{{ player.number }}</span>
              @if (player.photoUrl) {
                <img class="avatar squad-avatar" [src]="player.photoUrl" [alt]="player.name">
              } @else {
                <span class="avatar squad-avatar" [class.avatar--keeper]="player.position === 'Goalkeeper'" aria-hidden="true">{{ player.initials }}</span>
              }
              <span class="squad-member-name">{{ player.name }}</span>
              <span class="squad-member-position">{{ player.position }}</span>
              <span class="squad-member-hint">View player</span>
            </button>
          }
        </div>
      } @else {
        <div class="squad-empty">
          <span class="section-kicker">{{ selectedTeam() }} · {{ selectedAgeLabel() }}</span>
          <h2>Squad details coming soon</h2>
          <p>The roster for this category has not been added yet. Check back for team updates.</p>
        </div>
      }

      @if (selectedPlayer(); as player) {
        <section class="selected-player-section" aria-label="Selected player details and formation">
          <article class="selected-player-card">
            <div class="selected-player-profile">
              @if (player.photoUrl) {
                <img class="selected-player-avatar" [src]="player.photoUrl" [alt]="player.name">
              } @else {
                <span class="selected-player-avatar" [class.avatar--keeper]="player.position === 'Goalkeeper'" aria-hidden="true">{{ player.initials }}</span>
              }
              <div>
                <p class="section-kicker">Player profile</p>
                <h2>{{ player.name }}</h2>
                <p class="selected-player-role">{{ player.position }}</p>
              </div>
            </div>
            <dl class="selected-player-details">
              <div><dt>Squad number</dt><dd>#{{ player.number }}</dd></div>
              <div><dt>Team</dt><dd>{{ player.team }}</dd></div>
              <div><dt>Age group</dt><dd>{{ selectedAgeLabel() }}</dd></div>
              <div><dt>Formation role</dt><dd>{{ player.fieldPosition }}</dd></div>
            </dl>
            <div class="player-personal-columns">
              <dl class="player-personal-column">
                <div><dt>Date of birth</dt><dd>{{ formatDateOfBirth(player.dateOfBirth) }}</dd></div>
                <div><dt>Age</dt><dd>{{ ageFromDateOfBirth(player.dateOfBirth) }}</dd></div>
              </dl>
              <dl class="player-personal-column">
                <div><dt>Height</dt><dd>{{ formatHeight(player.heightCm) }}</dd></div>
                <div><dt>Weight</dt><dd>{{ formatWeight(player.weightKg) }}</dd></div>
              </dl>
            </div>
          </article>

          <section class="formation-panel" aria-label="Player position on the pitch">
            <div class="formation-heading">
              <div>
                <p class="section-kicker">Starting formation</p>
                <h2>1–4–3–3</h2>
              </div>
              <p><span class="formation-legend formation-legend--active"></span>{{ player.name }} <span class="formation-legend formation-legend--inactive"></span>Other positions</p>
            </div>
            <div class="football-pitch" role="img" [attr.aria-label]="player.name + ' shown at ' + player.fieldPosition + ' in a 1-4-3-3 formation'">
              <span class="pitch-halfway-line" aria-hidden="true"></span>
              <span class="pitch-center-circle" aria-hidden="true"></span>
              <span class="pitch-box pitch-box--top" aria-hidden="true"></span>
              <span class="pitch-box pitch-box--bottom" aria-hidden="true"></span>
              @for (slot of formationSlots; track slot.id) {
                <div
                  class="pitch-slot"
                  [class.pitch-slot--active]="player.fieldSlot === slot.id"
                  [style.grid-row]="slot.row"
                  [style.grid-column]="slot.column"
                >
                  @if (player.fieldSlot === slot.id) {
                    <div class="pitch-player">
                      @if (player.photoUrl) {
                        <img [src]="player.photoUrl" [alt]="player.name">
                      } @else {
                        <span class="pitch-player-avatar">{{ player.initials }}</span>
                      }
                      <strong>{{ player.name }}</strong>
                      <small>{{ slot.label }}</small>
                    </div>
                  } @else {
                    <span class="pitch-slot-label">{{ slot.shortLabel }}</span>
                  }
                </div>
              }
            </div>
          </section>
        </section>
      } @else if (players().length) {
        <p class="squad-selection-hint">Select a player to view their details and position on the 1–4–3–3 pitch.</p>
      }

      <section class="coaching-staff" aria-labelledby="coaching-staff-heading">
        <header class="coaching-staff-heading">
          <div>
            <p class="section-kicker">Guidance on and off the pitch</p>
            <h2 id="coaching-staff-heading">Coaching staff</h2>
          </div>
        </header>
        <div class="coaching-staff-grid">
          @for (coach of coaches; track coach.name) {
            <button
              class="coach-card"
              type="button"
              [class.coach-card--selected]="selectedCoach()?.name === coach.name"
              [attr.aria-expanded]="selectedCoach()?.name === coach.name"
              [attr.aria-controls]="selectedCoach()?.name === coach.name ? 'selected-coach-details' : null"
              (click)="selectCoach(coach)"
            >
              <span class="coach-avatar" aria-hidden="true">{{ coach.initials }}</span>
              <div class="coach-info">
                <h3>{{ coach.name }}</h3>
                <p class="coach-role">{{ coach.role }}</p>
                <span class="coach-card-hint">View coach details</span>
              </div>
            </button>
          }
        </div>
        @if (selectedCoach(); as coach) {
          <section class="selected-coach-section" id="selected-coach-details" aria-label="Selected coach details">
            <article class="selected-coach-panel">
              <div class="selected-coach-profile">
                <span class="selected-coach-avatar" aria-hidden="true">{{ coach.initials }}</span>
                <div>
                  <p class="section-kicker">Coach profile</p>
                  <h3>{{ coach.name }}</h3>
                  <p class="selected-coach-role">{{ coach.role }}</p>
                </div>
              </div>
              <div class="selected-coach-info">
                <div>
                  <p class="section-kicker">About</p>
                  <p class="selected-coach-description">{{ coach.description }}</p>
                </div>
                <div>
                  <p class="section-kicker">Coaching focus</p>
                  <div class="coach-focus" aria-label="Coaching focus areas">
                    @for (focus of coach.focusAreas; track focus) {
                      <span>{{ focus }}</span>
                    }
                  </div>
                </div>
                @if (coach.squadRole) {
                  <div class="selected-coach-player-role">
                    <p class="section-kicker">Squad role</p>
                    <p>{{ coach.squadRole }}</p>
                  </div>
                }
              </div>
            </article>
          </section>
        }
      </section>
    </section>
  `,
})
export class SquadPage {
  protected readonly coaches: Coach[] = [
    {
      name: 'P Kathiravan',
      role: 'Head Coach',
      initials: 'PK',
      description: 'Leads the Vipers FC coaching program and player development.',
      focusAreas: ['Team coaching', 'Player development'],
    },
    {
      name: 'Kishore C',
      role: 'Goalkeeper Coach',
      initials: 'KC',
      description: 'Provides position-specific training to support the club’s goalkeepers.',
      focusAreas: ['Goalkeeping fundamentals', 'Match preparation'],
      squadRole: 'Also a Men’s squad player · Forward',
    },
  ];
  protected readonly teams: TeamCategory[] = ['Men', 'Women'];
  protected readonly ageGroups: AgeGroup[] = [
    { id: 'u14', label: 'Under 14', shortLabel: 'U14' },
    { id: 'u17', label: 'Under 17', shortLabel: 'U17' },
    { id: 'u21', label: 'Under 21', shortLabel: 'U21' },
    { id: 'above21', label: 'Above 21', shortLabel: '21+' },
  ];
  protected readonly formationSlots: FormationSlot[] = [
    { id: 'gk', label: 'Goalkeeper', shortLabel: 'GK', row: '1', column: '2 / span 2' },
    { id: 'lb', label: 'Left back', shortLabel: 'LB', row: '2', column: '1' },
    { id: 'lcb', label: 'Center back', shortLabel: 'CB', row: '2', column: '2' },
    { id: 'rcb', label: 'Center back', shortLabel: 'CB', row: '2', column: '3' },
    { id: 'rb', label: 'Right back', shortLabel: 'RB', row: '2', column: '4' },
    { id: 'lm', label: 'Central midfielder', shortLabel: 'CM', row: '3', column: '1' },
    { id: 'cm', label: 'Central midfielder', shortLabel: 'CM', row: '3', column: '2 / span 2' },
    { id: 'rm', label: 'Central midfielder', shortLabel: 'CM', row: '3', column: '4' },
    { id: 'lw', label: 'Left wing', shortLabel: 'LW', row: '4', column: '1' },
    { id: 'st', label: 'Striker', shortLabel: 'ST', row: '4', column: '2 / span 2' },
    { id: 'rw', label: 'Right wing', shortLabel: 'RW', row: '4', column: '4' },
  ];
  protected readonly selectedTeam = signal<TeamCategory>('Men');
  protected readonly selectedAge = signal<AgeCategory>('above21');
  protected readonly selectedPlayer = signal<SquadMember | null>(null);
  protected readonly selectedCoach = signal<Coach | null>(null);
  protected readonly players = computed(() =>
    this.allPlayers.filter(
      (player) => player.team === this.selectedTeam() && player.ageCategory === this.selectedAge(),
    ),
  );
  protected readonly playerCount = computed(() => String(this.players().length).padStart(2, '0'));
  protected readonly selectedAgeLabel = computed(
    () => this.ageGroups.find((group) => group.id === this.selectedAge())?.label ?? '',
  );

  private readonly allPlayers: SquadMember[] = [
    {
      id: 'kishore-c',
      number: '10',
      name: 'Kishore C',
      position: 'Forward',
      initials: 'KC',
      dateOfBirth: null,
      heightCm: null,
      weightKg: null,
      team: 'Men',
      ageCategory: 'above21',
      fieldSlot: 'st',
      fieldPosition: 'Striker',
    },
    {
      id: 'arjun-r',
      number: '8',
      name: 'Arjun R',
      position: 'Midfielder',
      initials: 'AR',
      dateOfBirth: null,
      heightCm: null,
      weightKg: null,
      team: 'Men',
      ageCategory: 'above21',
      fieldSlot: 'cm',
      fieldPosition: 'Central midfielder',
    },
    {
      id: 'vishnu-p',
      number: '4',
      name: 'Vishnu P',
      position: 'Defender',
      initials: 'VP',
      dateOfBirth: null,
      heightCm: null,
      weightKg: null,
      team: 'Men',
      ageCategory: 'above21',
      fieldSlot: 'lcb',
      fieldPosition: 'Center back',
    },
    {
      id: 'nithin-s',
      number: '1',
      name: 'Nithin S',
      position: 'Goalkeeper',
      initials: 'NS',
      dateOfBirth: null,
      heightCm: null,
      weightKg: null,
      team: 'Men',
      ageCategory: 'above21',
      fieldSlot: 'gk',
      fieldPosition: 'Goalkeeper',
    },
  ];

  protected selectTeam(team: TeamCategory): void {
    this.selectedTeam.set(team);
    this.selectedPlayer.set(null);
  }

  protected selectAge(age: AgeCategory): void {
    this.selectedAge.set(age);
    this.selectedPlayer.set(null);
  }

  protected selectPlayer(player: SquadMember): void {
    this.selectedCoach.set(null);
    this.selectedPlayer.set(player);
  }

  protected selectCoach(coach: Coach): void {
    this.selectedPlayer.set(null);
    this.selectedCoach.update((current) => current?.name === coach.name ? null : coach);
  }

  protected formatDateOfBirth(dateOfBirth: string | null): string {
    if (!dateOfBirth) {
      return 'Not provided';
    }

    const [year, month, day] = dateOfBirth.split('-').map(Number);
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(year, month - 1, day));
  }

  protected ageFromDateOfBirth(dateOfBirth: string | null): string {
    if (!dateOfBirth) {
      return 'Not provided';
    }

    const [year, month, day] = dateOfBirth.split('-').map(Number);
    const today = new Date();
    const birthdayNotReached =
      today.getMonth() + 1 < month ||
      (today.getMonth() + 1 === month && today.getDate() < day);
    const age = today.getFullYear() - year - Number(birthdayNotReached);
    return `${age} years`;
  }

  protected formatHeight(heightCm: number | null): string {
    return heightCm === null ? 'Not provided' : `${heightCm} cm`;
  }

  protected formatWeight(weightKg: number | null): string {
    return weightKg === null ? 'Not provided' : `${weightKg} kg`;
  }
}
