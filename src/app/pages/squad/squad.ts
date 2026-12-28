import { Component, computed, signal } from '@angular/core';

type TeamCategory = 'Men' | 'Women';
type AgeCategory = 'u14' | 'u17' | 'u21' | 'above21';

interface SquadMember {
  id: string;
  number: string;
  name: string;
  position: string;
  initials: string;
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
    </section>
  `,
})
export class SquadPage {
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
    this.selectedPlayer.set(player);
  }
}
