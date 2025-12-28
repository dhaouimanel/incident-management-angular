// src/app/shared/services/auth.service.ts
import { Injectable } from '@angular/core';
import { Auth, signInWithEmailAndPassword, signOut, User } from '@angular/fire/auth';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(
    private auth: Auth,
    private firestore: Firestore,
    private router: Router
  ) {}

  // 🟦 Login
  async login(email: string, password: string): Promise<User> {
    const userCredential = await signInWithEmailAndPassword(this.auth, email, password);
    return userCredential.user;
  }

  // 🟦 Logout
  async logout(): Promise<void> {
    try {
      await signOut(this.auth);
      // Nettoyer le stockage si nécessaire
      localStorage.removeItem('userRole');
      sessionStorage.clear();
      // Rediriger vers la page de login
      this.router.navigate(['/login']);
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
      throw new Error('Échec de la déconnexion');
    }
  }

  // 🟦 Récupérer rôle depuis Firestore
  async getUserRole(uid: string): Promise<string | null> {
    try {
      const ref = doc(this.firestore, `users/${uid}`);
      const snap = await getDoc(ref);
      return snap.exists() ? snap.data()['role'] : null;
    } catch (error) {
      console.error('Erreur lors de la récupération du rôle:', error);
      return null;
    }
  }

  // 🟦 Récupérer l'utilisateur actuel
  getCurrentUser(): Promise<User | null> {
    return new Promise((resolve) => {
      const unsubscribe = this.auth.onAuthStateChanged(user => {
        resolve(user);
        unsubscribe();
      });
    });
  }

  // 🟦 Vérifier si l'utilisateur est connecté
  isLoggedIn(): boolean {
    return this.auth.currentUser !== null;
  }

  // 🟦 Obtenir l'ID de l'utilisateur actuel
  getCurrentUserId(): string | null {
    return this.auth.currentUser?.uid || null;
  }
}
