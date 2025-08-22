import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user.service';
import { UserContextService } from '../../services/user-context.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule]
})
export class LoginComponent {
  loginForm: FormGroup;
  submitted = false;
  errorMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private userService: UserService,
    private userContext: UserContextService  
  ) {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  get f() { return this.loginForm.controls; }

  onSubmit() {
  this.submitted = true;
  if (this.loginForm.invalid) {
    return;
  }

  const { email, password } = this.loginForm.value;
  this.authService.login({ email, password }).subscribe({
    next: () => {
      // Après connexion, on récupère les infos utilisateur
      this.userService.getProfile().subscribe({
        next: (user) => {
          this.userContext.setUser(user);
          this.router.navigate(['/home']);
        },
        error: () => {
          this.errorMessage = 'Erreur lors de la récupération du profil utilisateur';
        }
      });
    },
    error: (error) => {
      this.errorMessage = error.message || 'Login failed';
    }
  });
}
}
