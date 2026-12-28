import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, computed, inject, Injectable, signal } from '@angular/core';

export interface PlayerDetails {
  dateOfBirth: string;
  heightCm: number | null;
  weightKg: number | null;
  phoneNumber: string;
  playingPosition: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
}

export interface UserProfile extends PlayerDetails {
  firstName: string;
  lastName: string;
  email: string;
  photoDataUrl: string | null;
}

type StoredUserProfile = Partial<UserProfile> &
  Pick<UserProfile, 'firstName' | 'lastName' | 'email'>;

const PROFILE_KEY = 'vipersfc.demo.profile';
const SESSION_KEY = 'vipersfc.demo.authenticated';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private readonly platformId = inject(PLATFORM_ID);
  readonly profile = signal<UserProfile | null>(null);
  readonly isAuthenticated = signal(false);
  readonly initials = computed(() => {
    const profile = this.profile();
    return profile
      ? `${profile.firstName.charAt(0)}${profile.lastName.charAt(0)}`.toUpperCase()
      : '';
  });

  restoreSession(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const storedProfile = sessionStorage.getItem(PROFILE_KEY);
    if (!storedProfile) {
      return;
    }

    const stored: unknown = JSON.parse(storedProfile);
    if (!this.isStoredUserProfile(stored)) {
      sessionStorage.removeItem(PROFILE_KEY);
      sessionStorage.removeItem(SESSION_KEY);
      throw new Error('The saved Vipers FC demo profile is invalid.');
    }

    const profile = this.normalizeProfile(stored);
    this.profile.set(profile);
    this.isAuthenticated.set(sessionStorage.getItem(SESSION_KEY) === 'true');
  }

  createDemoProfile(profile: Pick<UserProfile, 'firstName' | 'lastName' | 'email'>): void {
    this.profile.set({
      ...profile,
      photoDataUrl: null,
      dateOfBirth: '',
      heightCm: null,
      weightKg: null,
      phoneNumber: '',
      playingPosition: '',
      emergencyContactName: '',
      emergencyContactPhone: '',
    });
    this.isAuthenticated.set(true);
    this.saveProfile();
  }

  loginWithEmail(email: string): boolean {
    const profile = this.profile();
    if (!profile || profile.email.toLowerCase() !== email.trim().toLowerCase()) {
      return false;
    }

    this.isAuthenticated.set(true);
    if (isPlatformBrowser(this.platformId)) {
      sessionStorage.setItem(SESSION_KEY, 'true');
    }
    return true;
  }

  updateProfile(profile: UserProfile): void {
    this.profile.set(profile);
    this.saveProfile();
  }

  logout(): void {
    this.isAuthenticated.set(false);
    if (isPlatformBrowser(this.platformId)) {
      sessionStorage.removeItem(SESSION_KEY);
    }
  }

  private saveProfile(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const profile = this.profile();
    if (profile) {
      sessionStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      sessionStorage.setItem(SESSION_KEY, 'true');
    }
  }

  private isStoredUserProfile(value: unknown): value is StoredUserProfile {
    if (typeof value !== 'object' || value === null) {
      return false;
    }

    return (
      'firstName' in value &&
      typeof value.firstName === 'string' &&
      'lastName' in value &&
      typeof value.lastName === 'string' &&
      'email' in value &&
      typeof value.email === 'string' &&
      (!('photoDataUrl' in value) ||
        typeof value.photoDataUrl === 'string' ||
        value.photoDataUrl === null) &&
      (!('dateOfBirth' in value) || typeof value.dateOfBirth === 'string') &&
      (!('heightCm' in value) ||
        typeof value.heightCm === 'number' ||
        value.heightCm === null) &&
      (!('weightKg' in value) ||
        typeof value.weightKg === 'number' ||
        value.weightKg === null) &&
      (!('phoneNumber' in value) || typeof value.phoneNumber === 'string') &&
      (!('playingPosition' in value) || typeof value.playingPosition === 'string') &&
      (!('emergencyContactName' in value) ||
        typeof value.emergencyContactName === 'string') &&
      (!('emergencyContactPhone' in value) ||
        typeof value.emergencyContactPhone === 'string')
    );
  }

  private normalizeProfile(profile: StoredUserProfile): UserProfile {
    return {
      firstName: profile.firstName,
      lastName: profile.lastName,
      email: profile.email,
      photoDataUrl: profile.photoDataUrl ?? null,
      dateOfBirth: profile.dateOfBirth ?? '',
      heightCm: profile.heightCm ?? null,
      weightKg: profile.weightKg ?? null,
      phoneNumber: this.normalizeIndianMobileNumber(profile.phoneNumber ?? ''),
      playingPosition: profile.playingPosition ?? '',
      emergencyContactName: profile.emergencyContactName ?? '',
      emergencyContactPhone: this.normalizeIndianMobileNumber(profile.emergencyContactPhone ?? ''),
    };
  }

  private normalizeIndianMobileNumber(phoneNumber: string): string {
    const digits = phoneNumber.replace(/\D/g, '');
    return digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  }
}
