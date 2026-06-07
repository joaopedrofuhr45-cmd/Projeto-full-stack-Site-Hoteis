import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink, ButtonComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  readonly email = signal('demo@email.com');
  readonly senha = signal('123456');
  readonly error = signal('');

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
  ) {}

  entrar(): void {
    const ok = this.authService.login({
      email: this.email(),
      senha: this.senha(),
    });

    if (!ok) {
      this.error.set('Email ou senha invalidos. Use demo@email.com e 123456.');
      return;
    }

    this.router.navigateByUrl('/dashboard');
  }
}
