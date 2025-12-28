// src/app/agent/agent-layout/agent-layout.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, RouterOutlet } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  selector: 'app-agent-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet],
  template: `
    <div class="agent-dashboard">
      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="sidebar-header">
          <div class="logo">
            <span class="logo-icon">👮</span>
            <h2>Agent Portal</h2>
          </div>
          <div class="user-profile">
            <div class="avatar">{{ getInitial(userName) }}</div>
            <div class="user-info">
              <span class="user-name">{{ userName }}</span>
              <span class="user-role">Agent Sécurité</span>
            </div>
          </div>
        </div>

        <nav class="sidebar-menu">
          <ul>
            <li [class.active]="isActive('incidents') && !isActive('incidents/create')">
              <a routerLink="/agent/incidents">
                <span class="menu-icon">📋</span>
                <span>Mes Incidents</span>
              </a>
            </li>
            <li [class.active]="isActive('incidents/create')">
              <a routerLink="/agent/incidents/create">
                <span class="menu-icon">➕</span>
                <span>Nouvel Incident</span>
              </a>
            </li>
            <li [class.active]="isActive('profile')">
              <a routerLink="/agent/profile">
                <span class="menu-icon">👤</span>
                <span>Mon Profil</span>
              </a>
            </li>
            <li [class.active]="isActive('reports')">
              <a routerLink="/agent/reports">
                <span class="menu-icon">📊</span>
                <span>Mes Rapports</span>
              </a>
            </li>
          </ul>

          <div class="sidebar-footer">
            <div class="stats-card">
              <div class="stats-header">
                <span class="stats-icon">📈</span>
                <span>Mes Stats</span>
              </div>
              <div class="stats-content">
                <div class="stat-item">
                  <span class="stat-label">Incidents actifs</span>
                  <span class="stat-value">8</span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">Résolus</span>
                  <span class="stat-value">15</span>
                </div>
              </div>
            </div>
            <button class="logout-btn" (click)="logout()">
              <span class="logout-icon">🚪</span>
              <span>Déconnexion</span>
            </button>
          </div>
        </nav>
      </aside>

      <!-- Main Content -->
      <main class="main-content">
        <!-- Header -->
        <header class="main-header">
          <div class="header-left">
            <h1>{{ getPageTitle() }}</h1>
            <p class="breadcrumb">{{ getBreadcrumb() }}</p>
          </div>
          <div class="header-right">
            <div class="notifications">
              <button class="notification-btn">
                <span class="notification-icon">🔔</span>
                <span class="notification-badge" *ngIf="notificationCount > 0">{{ notificationCount }}</span>
              </button>
            </div>
            <div class="date-display">
              {{ currentDate }}
            </div>
          </div>
        </header>

        <!-- Content Area -->
        <div class="content-area">
          <router-outlet></router-outlet>
        </div>
      </main>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background: #f5f7fa;
    }

    .agent-dashboard {
      display: flex;
      min-height: 100vh;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    }

    /* Sidebar Styles - Augmenter la taille */
    .sidebar {
      width: 300px; /* Augmenté de 280px à 300px */
      background: linear-gradient(180deg, #047857 0%, #059669 100%);
      color: white;
      display: flex;
      flex-direction: column;
      box-shadow: 4px 0 20px rgba(0, 0, 0, 0.1);
      z-index: 100;
      min-height: 100vh; /* S'assurer qu'il prend toute la hauteur */
    }

    .sidebar-header {
      padding: 28px 24px; /* Augmenté le padding */
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 15px; /* Augmenté l'espace */
      margin-bottom: 28px; /* Augmenté la marge */
    }

    .logo-icon {
      font-size: 36px; /* Augmenté de 32px */
    }

    .logo h2 {
      font-size: 20px; /* Augmenté de 18px */
      font-weight: 600;
      margin: 0;
      color: white;
    }

    .user-profile {
      display: flex;
      align-items: center;
      gap: 15px; /* Augmenté l'espace */
      padding: 16px; /* Augmenté le padding */
      background: rgba(255, 255, 255, 0.1);
      border-radius: 12px; /* Augmenté le rayon */
    }

    .avatar {
      width: 48px; /* Augmenté de 40px */
      height: 48px; /* Augmenté de 40px */
      background: linear-gradient(135deg, #10b981 0%, #047857 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 20px; /* Augmenté de 18px */
      color: white;
    }

    .user-info {
      display: flex;
      flex-direction: column;
    }

    .user-name {
      font-weight: 600;
      font-size: 15px; /* Augmenté de 14px */
    }

    .user-role {
      font-size: 13px; /* Augmenté de 12px */
      opacity: 0.8;
    }

    .sidebar-menu {
      flex: 1;
      padding: 24px 0; /* Augmenté le padding */
      display: flex;
      flex-direction: column;
    }

    .sidebar-menu ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .sidebar-menu li {
      margin: 6px 16px; /* Augmenté la marge */
    }

    .sidebar-menu li a {
      display: flex;
      align-items: center;
      gap: 15px; /* Augmenté l'espace */
      padding: 16px 20px; /* Augmenté le padding */
      color: rgba(255, 255, 255, 0.8);
      text-decoration: none;
      border-radius: 10px; /* Augmenté le rayon */
      transition: all 0.3s ease;
      font-size: 15px; /* Augmenté de 14px */
      font-weight: 500;
    }

    .sidebar-menu li a:hover {
      background: rgba(255, 255, 255, 0.1);
      color: white;
    }

    .sidebar-menu li.active a {
      background: rgba(255, 255, 255, 0.15);
      color: white;
      border-left: 5px solid #10b981; /* Augmenté l'épaisseur */
    }

    .menu-icon {
      font-size: 22px; /* Augmenté de 20px */
      width: 28px; /* Augmenté de 24px */
      text-align: center;
    }

    .sidebar-footer {
      padding: 24px; /* Augmenté le padding */
      margin-top: auto;
    }

    .stats-card {
      background: rgba(255, 255, 255, 0.1);
      border-radius: 12px; /* Augmenté le rayon */
      padding: 20px; /* Augmenté le padding */
      margin-bottom: 20px; /* Augmenté la marge */
    }

    .stats-header {
      display: flex;
      align-items: center;
      gap: 10px; /* Augmenté l'espace */
      margin-bottom: 15px; /* Augmenté la marge */
      font-size: 15px; /* Augmenté de 14px */
      opacity: 0.9;
    }

    .stats-icon {
      font-size: 20px; /* Augmenté de 18px */
    }

    .stats-content {
      display: flex;
      flex-direction: column;
      gap: 12px; /* Augmenté l'espace */
    }

    .stat-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px; /* Augmenté de 13px */
    }

    .stat-label {
      opacity: 0.8;
    }

    .stat-value {
      font-weight: 600;
      color: #a7f3d0;
      font-size: 15px; /* Ajouté */
    }

    .logout-btn {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 12px; /* Augmenté l'espace */
      padding: 14px 18px; /* Augmenté le padding */
      background: rgba(239, 68, 68, 0.2);
      color: white;
      border: none;
      border-radius: 10px; /* Augmenté le rayon */
      cursor: pointer;
      font-size: 15px; /* Augmenté de 14px */
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .logout-btn:hover {
      background: rgba(239, 68, 68, 0.3);
    }

    .logout-icon {
      font-size: 20px; /* Augmenté de 18px */
    }

    /* Main Content Styles - Augmenter la taille */
    .main-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      min-height: 100vh; /* S'assurer qu'il prend toute la hauteur */
    }

    .main-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px 40px; /* Augmenté le padding */
      background: white;
      border-bottom: 1px solid #e5e7eb;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
    }

    .header-left h1 {
      font-size: 28px; /* Augmenté de 24px */
      font-weight: 600;
      color: #111827;
      margin: 0 0 6px 0; /* Augmenté la marge */
    }

    .breadcrumb {
      font-size: 16px; /* Augmenté de 14px */
      color: #6b7280;
      margin: 0;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 24px; /* Augmenté l'espace */
    }

    .notifications {
      position: relative;
    }

    .notification-btn {
      background: none;
      border: none;
      font-size: 24px; /* Augmenté de 20px */
      cursor: pointer;
      position: relative;
      padding: 10px; /* Augmenté le padding */
      border-radius: 10px; /* Augmenté le rayon */
      transition: background 0.2s;
    }

    .notification-btn:hover {
      background: #f3f4f6;
    }

    .notification-badge {
      position: absolute;
      top: 0;
      right: 0;
      background: #ef4444;
      color: white;
      font-size: 13px; /* Augmenté de 12px */
      width: 20px; /* Augmenté de 18px */
      height: 20px; /* Augmenté de 18px */
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .date-display {
      font-size: 15px; /* Augmenté de 14px */
      color: #6b7280;
      padding: 10px 18px; /* Augmenté le padding */
      background: #f9fafb;
      border-radius: 10px; /* Augmenté le rayon */
      border: 1px solid #e5e7eb;
    }

    /* Content Area - Augmenter la taille */
    .content-area {
      padding: 32px 40px; /* Augmenté le padding */
      flex: 1;
      min-height: calc(100vh - 120px); /* Hauteur minimale */
    }

    /* Responsive */
    @media (max-width: 768px) {
      .sidebar {
        width: 100px; /* Augmenté de 80px */
      }

      .logo h2, .user-info, .sidebar-menu span:not(.menu-icon),
      .stats-header span:not(.stats-icon), .stat-label {
        display: none;
      }

      .sidebar-menu li a {
        justify-content: center;
        padding: 20px; /* Augmenté de 16px */
      }

      .menu-icon {
        font-size: 28px; /* Augmenté de 24px */
      }

      .main-header {
        padding: 20px 24px;
      }

      .header-left h1 {
        font-size: 24px;
      }

      .content-area {
        padding: 24px;
      }
    }

    @media (max-width: 480px) {
      .main-header {
        flex-direction: column;
        gap: 16px;
        align-items: flex-start;
      }

      .header-right {
        width: 100%;
        justify-content: space-between;
      }
    }
  `]
})
export class AgentLayoutComponent implements OnInit {
  userName: string = 'Agent';
  currentDate: string;
  notificationCount: number = 2;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    this.currentDate = now.toLocaleDateString('fr-FR', options);
  }

  ngOnInit(): void {
    this.getCurrentUser();
  }

  async getCurrentUser(): Promise<void> {
    try {
      const user = await this.authService.getCurrentUser();
      if (user?.email) {
        this.userName = user.email.split('@')[0];
      }
    } catch (error) {
      console.error('Erreur lors de la récupération de l\'utilisateur:', error);
    }
  }

  getInitial(name: string): string {
    if (!name) return 'A';
    return name.charAt(0).toUpperCase();
  }

  isActive(route: string): boolean {
    return this.router.url.includes(route);
  }

  getPageTitle(): string {
    const url = this.router.url;
    if (url.includes('/incidents/create')) return 'Nouvel Incident';
    if (url.includes('/incidents/') && !url.includes('/create')) {
      const id = url.split('/').pop();
      return id ? `Incident #${id}` : 'Détails Incident';
    }
    if (url.includes('/incidents')) return 'Mes Incidents';
    if (url.includes('/profile')) return 'Mon Profil';
    if (url.includes('/reports')) return 'Mes Rapports';
    return 'Tableau de bord';
  }

  getBreadcrumb(): string {
    const url = this.router.url;
    if (url.includes('/incidents/create')) return 'Agent / Incidents / Nouveau';
    if (url.includes('/incidents/') && !url.includes('/create')) return 'Agent / Incidents / Détails';
    if (url.includes('/incidents')) return 'Agent / Incidents';
    if (url.includes('/profile')) return 'Agent / Profil';
    if (url.includes('/reports')) return 'Agent / Rapports';
    return 'Agent';
  }

  async logout(): Promise<void> {
    try {
      await this.authService.logout();
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
      alert('Erreur lors de la déconnexion. Veuillez réessayer.');
    }
  }
}
