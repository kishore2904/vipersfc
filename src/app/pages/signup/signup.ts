import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthStore } from '../../services/auth-store';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-signup-page',
  templateUrl: './signup.html',
})
export class SignupPage {
  protected firstName = '';
  protected lastName = '';
  protected email = '';
  protected password = '';
  protected confirmPassword = '';
  protected readonly message = signal('');

  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);

  protected onSubmit(): void {
    if (this.password !== this.confirmPassword) {
      this.message.set('Passwords do not match.');
      return;
    }

    const firstName = this.firstName.trim();
    const lastName = this.lastName.trim();
    const email = this.email.trim();
    if (!firstName || !lastName || !email) {
      this.message.set('Enter your first name, last name, and email address.');
      return;
    }

    this.auth.createDemoProfile({ firstName, lastName, email });
    void this.router.navigateByUrl('/profile');
  }
}
