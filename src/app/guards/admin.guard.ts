import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../shared/services/auth.service'; // <-- corriger le chemin

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  async canActivate(): Promise<boolean> {
  const user = await this.auth.getCurrentUser();  // maintenant existe
  const role = user ? await this.auth.getUserRole(user.uid) : null;
  if (role === 'admin') return true;
  this.router.navigate(['/login']);
  return false;
}

}
