import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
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

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
  ) {}

  cadastrar(): void {
    if (this.nome().trim().length < 3 || this.senha().length < 6) {
      this.error.set('Informe um nome valido e uma senha com pelo menos 6 caracteres.');
      return;
    }

    const ok = this.authService.register({
      nome: this.nome(),
      email: this.email(),
      senha: this.senha(),
    });

    if (!ok) {
      this.error.set('Esse email ja esta cadastrado.');
      return;
    }

    this.router.navigateByUrl('/dashboard');
  }
}
