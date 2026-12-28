import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthStore } from '../../services/auth-store';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-login-page',
  templateUrl: './login.html',
})
export class LoginPage {
  protected email = '';
  protected password = '';
  protected readonly message = signal('');

  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);

  protected onSubmit(): void {
    const signedIn = this.auth.loginWithEmail(this.email);
    if (!signedIn) {
      this.message.set('No demo profile was found for that email. Create an account first.');
      return;
    }

    void this.router.navigateByUrl('/profile');
  }
}
