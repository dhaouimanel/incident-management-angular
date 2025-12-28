import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

// Firebase
import { Auth } from '@angular/fire/auth';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { Firestore, doc, setDoc, serverTimestamp } from '@angular/fire/firestore';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  form!: FormGroup; // ← on initialise après dans le constructeur
  loading = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private auth: Auth,
    private firestore: Firestore
  ) {
    // Initialise le formulaire ici, après que fb est disponible
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['agent'] // valeur par défaut
    });
  }

  async register() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.error = null;
    this.loading = true;

    const { email, password, role } = this.form.value as { email: string; password: string; role: string };

    try {
      // 1) Créer l'utilisateur dans Firebase Auth
      const userCred = await createUserWithEmailAndPassword(this.auth, email, password);

      // 2) Enregistrer infos supplémentaires dans Firestore
      const uid = userCred.user.uid;
      await setDoc(doc(this.firestore, `users/${uid}`), {
        email,
        role,
        createdAt: serverTimestamp()
      });

      // 3) Rediriger vers login
      this.router.navigate(['/login']);
    } catch (err: any) {
      console.error('Register error', err);
      if (err.code === 'auth/email-already-in-use') {
        this.error = 'Email déjà utilisé.';
      } else if (err.code === 'auth/invalid-email') {
        this.error = 'Email invalide.';
      } else if (err.code === 'auth/weak-password') {
        this.error = 'Mot de passe trop court (min 6).';
      } else {
        this.error = err.message || 'Erreur lors de la création du compte.';
      }
    } finally {
      this.loading = false;
    }
  }
}
