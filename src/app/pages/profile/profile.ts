import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthStore, UserProfile } from '../../services/auth-store';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-profile-page',
  templateUrl: './profile.html',
})
export class ProfilePage {
  protected readonly auth = inject(AuthStore);
  protected readonly message = signal('');
  protected readonly latestBirthDate = new Date().toISOString().slice(0, 10);

  protected savePlayerDetails(profile: UserProfile): void {
    const updatedProfile = {
      ...profile,
      phoneNumber: profile.phoneNumber.trim(),
      emergencyContactName: profile.emergencyContactName.trim(),
      emergencyContactPhone: profile.emergencyContactPhone.trim(),
    };

    if (
      !updatedProfile.dateOfBirth ||
      updatedProfile.heightCm === null ||
      updatedProfile.weightKg === null ||
      !updatedProfile.phoneNumber ||
      !updatedProfile.playingPosition ||
      !updatedProfile.emergencyContactName ||
      !updatedProfile.emergencyContactPhone
    ) {
      this.message.set('Complete every required player detail before saving.');
      return;
    }

    const indianMobileNumber = /^[6-9]\d{9}$/;
    if (
      !indianMobileNumber.test(updatedProfile.phoneNumber) ||
      !indianMobileNumber.test(updatedProfile.emergencyContactPhone)
    ) {
      this.message.set('Enter valid Indian mobile numbers: +91 followed by 10 digits starting from 6 to 9.');
      return;
    }

    this.auth.updateProfile(updatedProfile);
    this.message.set('Player details saved for this browser session.');
  }

  protected onPhotoSelected(event: Event): void {
    const input = event.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      this.message.set('Choose an image file for your profile photo.');
      input.value = '';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      this.message.set('Choose an image smaller than 2 MB.');
      input.value = '';
      return;
    }

    const profile = this.auth.profile();
    if (!profile) {
      this.message.set('Your profile is unavailable. Please sign in again.');
      input.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => this.message.set('The image could not be read. Please try another file.');
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        this.message.set('The image could not be read. Please try another file.');
        return;
      }

      this.auth.updateProfile({ ...profile, photoDataUrl: reader.result });
      this.message.set('Profile photo updated for this browser session.');
    };
    reader.readAsDataURL(file);
    input.value = '';
  }

  protected removePhoto(profile: UserProfile): void {
    this.auth.updateProfile({ ...profile, photoDataUrl: null });
    this.message.set('Profile photo removed.');
  }
}
