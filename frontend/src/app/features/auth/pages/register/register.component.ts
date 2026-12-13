import { Component, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink, ButtonComponent],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  readonly nome = signal('');
  readonly email = signal('');
  readonly senha = signal('');
  readonly error = signal('');
  readonly enviando = signal(false);

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
  ) {}

  cadastrar(): void {
    if (this.enviando()) return;

    if (this.nome().trim().length < 3 || this.senha().length < 6) {
      this.error.set('Informe um nome válido e uma senha com pelo menos 6 caracteres.');
      return;
    }

    this.enviando.set(true);
    this.error.set('');

    this.authService
      .register({
        nome: this.nome(),
        email: this.email(),
        senha: this.senha(),
      })
      .subscribe({
        next: () => this.router.navigateByUrl('/dashboard'),
        error: (erro: HttpErrorResponse) => {
          this.enviando.set(false);
          this.error.set(
            erro.error?.message ?? 'Não foi possível cadastrar. Tente de novo.',
          );
        },
      });
  }
}
