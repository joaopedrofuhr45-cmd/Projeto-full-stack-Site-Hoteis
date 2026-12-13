import { Component, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink, ButtonComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  readonly email = signal('');
  readonly senha = signal('');
  readonly error = signal('');
  readonly enviando = signal(false);

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
  ) {}

  entrar(): void {
    if (this.enviando()) return;
    this.enviando.set(true);
    this.error.set('');

    this.authService
      .login({ email: this.email(), senha: this.senha() })
      .subscribe({
        next: () => this.router.navigateByUrl('/dashboard'),
        error: (erro: HttpErrorResponse) => {
          this.enviando.set(false);
          this.error.set(
            erro.error?.message ?? 'Não foi possível entrar. Tente de novo.',
          );
        },
      });
  }
}
