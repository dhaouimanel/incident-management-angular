// src/app/auth/login/login.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  error: string | null = null;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  async submitLogin() {
    if (this.loginForm.invalid) {
      this.error = "Veuillez remplir tous les champs.";
      return;
    }

    this.loading = true;
    this.error = null;

    const { email, password } = this.loginForm.value;

    try {
      // 1️⃣ Login Firebase
      const user = await this.authService.login(email, password);

      // 2️⃣ Obtenir le rôle Firestore
      const role = await this.authService.getUserRole(user.uid);

      if (!role) {
        this.error = "Rôle introuvable. Contactez l'administrateur.";
        this.loading = false;
        return;
      }

      // 3️⃣ Redirection selon le rôle - CORRECTION ICI
      if (role === "admin") {
        this.router.navigate(['/admin/dashboard']);
      } else if (role === "agent") {
        this.router.navigate(['/agent']); // ← Changez cette ligne
      } else {
        this.error = "Rôle non autorisé. Contactez l'administrateur.";
      }

    } catch (err: any) {
      // Gestion améliorée des erreurs
      let errorMessage = "Erreur de connexion. Vérifiez vos identifiants.";

      if (err.code === 'auth/user-not-found') {
        errorMessage = "Utilisateur non trouvé.";
      } else if (err.code === 'auth/wrong-password') {
        errorMessage = "Mot de passe incorrect.";
      } else if (err.code === 'auth/invalid-email') {
        errorMessage = "Format d'email invalide.";
      } else if (err.code === 'auth/too-many-requests') {
        errorMessage = "Trop de tentatives. Réessayez plus tard.";
      }

      this.error = errorMessage;
      console.error('Erreur de connexion:', err);
    } finally {
      this.loading = false;
    }
  }
}
