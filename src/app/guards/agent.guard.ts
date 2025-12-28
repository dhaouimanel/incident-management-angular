// src/app/guards/agent.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../shared/services/auth.service';

@Injectable({ providedIn: 'root' })
export class AgentGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  async canActivate(): Promise<boolean> {
    try {
      const user = await this.auth.getCurrentUser();

      if (!user) {
        this.router.navigate(['/login']);
        return false;
      }

      const role = await this.auth.getUserRole(user.uid);

      // Autoriser à la fois les agents ET les admins (optionnel)
      if (role === 'agent' || role === 'admin') {
        return true;
      }

      this.router.navigate(['/login']);
      return false;
    } catch (error) {
      console.error('Erreur dans AgentGuard:', error);
      this.router.navigate(['/login']);
      return false;
    }
  }
}
