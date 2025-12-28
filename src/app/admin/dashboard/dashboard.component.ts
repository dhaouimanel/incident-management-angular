// src/app/admin/dashboard/dashboard.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, NgForOf } from '@angular/common';
import { Firestore, collectionData, collection, deleteDoc, doc } from '@angular/fire/firestore';
import { Observable, Subscription } from 'rxjs';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service'; // ✅ Import correct

interface Incident {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in_progress' | 'closed';
  reportedBy: string;
  createdAt: any;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NgForOf, RouterModule],
  template: `
    <div class="admin-dashboard">
      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="sidebar-header">
          <div class="logo">
            <span class="logo-icon">🛡️</span>
            <h2>Security Admin</h2>
          </div>
          <div class="user-profile">
            <div class="avatar">A</div>
            <div class="user-info">
              <span class="user-name">Administrateur</span>
              <span class="user-role">Super Admin</span>
            </div>
          </div>
        </div>

        <nav class="sidebar-menu">
          <ul>
            <li class="active">
              <a routerLink="/admin/dashboard">
                <span class="menu-icon">📊</span>
                <span>Tableau de bord</span>
              </a>
            </li>
            <li>
              <a routerLink="/admin/agents">
                <span class="menu-icon">👥</span>
                <span>Gestion Agents</span>
              </a>
            </li>
            <li>
              <a routerLink="/admin/incidents">
                <span class="menu-icon">🚨</span>
                <span>Tous les incidents</span>
              </a>
            </li>
            <li>
              <a routerLink="/admin/reports">
                <span class="menu-icon">📈</span>
                <span>Rapports</span>
              </a>
            </li>
            <li>
              <a routerLink="/admin/settings">
                <span class="menu-icon">⚙️</span>
                <span>Paramètres</span>
              </a>
            </li>
          </ul>

          <div class="sidebar-footer">
            <div class="stats-card">
              <div class="stats-header">
                <span class="stats-icon">📊</span>
                <span>Statistiques</span>
              </div>
              <div class="stats-content">
                <div class="stat-item">
                  <span class="stat-label">Incidents actifs</span>
                  <span class="stat-value">{{ activeIncidentsCount }}</span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">Résolus ce mois</span>
                  <span class="stat-value">24</span>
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
            <h1>Tableau de bord</h1>
            <p class="breadcrumb">Admin / Dashboard</p>
          </div>
          <div class="header-right">
            <div class="notifications">
              <button class="notification-btn">
                <span class="notification-icon">🔔</span>
                <span class="notification-badge">3</span>
              </button>
            </div>
            <div class="date-display">
              {{ currentDate }}
            </div>
          </div>
        </header>

        <!-- Stats Cards -->
        <div class="stats-grid">
          <div class="stat-card critical">
            <div class="stat-icon">🚨</div>
            <div class="stat-info">
              <h3>Incidents critiques</h3>
              <p class="stat-number">{{ criticalIncidentsCount }}</p>
              <p class="stat-change">+2 cette semaine</p>
            </div>
          </div>
          <div class="stat-card open">
            <div class="stat-icon">⏳</div>
            <div class="stat-info">
              <h3>En attente</h3>
              <p class="stat-number">{{ openIncidentsCount }}</p>
              <p class="stat-change">3 nouveaux</p>
            </div>
          </div>
          <div class="stat-card progress">
            <div class="stat-icon">🔄</div>
            <div class="stat-info">
              <h3>En traitement</h3>
              <p class="stat-number">{{ inProgressIncidentsCount }}</p>
              <p class="stat-change">-2 terminés</p>
            </div>
          </div>
          <div class="stat-card resolved">
            <div class="stat-icon">✅</div>
            <div class="stat-info">
              <h3>Résolus</h3>
              <p class="stat-number">{{ closedIncidentsCount }}</p>
              <p class="stat-change">87% taux de réussite</p>
            </div>
          </div>
        </div>

        <!-- Main Content Area -->
        <div class="content-area">
          <!-- Incidents Table -->
          <div class="card">
            <div class="card-header">
              <h2>Incidents récents</h2>
              <div class="card-actions">
                <button class="btn btn-primary" routerLink="/admin/incidents/new">
                  <span class="btn-icon">+</span>
                  Nouvel incident
                </button>
                <button class="btn btn-secondary">
                  <span class="btn-icon">📥</span>
                  Exporter
                </button>
              </div>
            </div>
            <div class="card-body">
              <div *ngIf="incidents$ | async as incidents; else loading">
                <div class="table-responsive">
                  <table class="incidents-table">
                    <thead>
                      <tr>
                        <th>Titre</th>
                        <th>Description</th>
                        <th>Priorité</th>
                        <th>Statut</th>
                        <th>Signalé par</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr *ngFor="let incident of incidents">
                        <td class="incident-title">
                          <strong>{{ incident.title }}</strong>
                        </td>
                        <td class="incident-description">
                          {{ getShortDescription(incident.description) }}
                        </td>
                        <td>
                          <span class="priority-badge" [ngClass]="'priority-' + incident.priority">
                            {{ getPriorityLabel(incident.priority) }}
                          </span>
                        </td>
                        <td>
                          <span class="status-badge" [ngClass]="'status-' + incident.status">
                            <span class="status-dot"></span>
                            {{ getStatusLabel(incident.status) }}
                          </span>
                        </td>
                        <td class="reported-by">
                          <div class="user-avatar-small">{{ getInitial(incident.reportedBy) }}</div>
                          {{ incident.reportedBy }}
                        </td>
                        <td class="actions">
                          <button class="btn-action view" (click)="viewIncidentDetail(incident.id)">
                            👁️
                          </button>
                          <button class="btn-action edit" (click)="editIncident(incident.id)">
                            ✏️
                          </button>
                          <button class="btn-action delete" (click)="deleteIncident(incident.id)">
                            🗑️
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <ng-template #loading>
                <div class="loading-state">
                  <div class="spinner"></div>
                  <p>Chargement des incidents...</p>
                </div>
              </ng-template>
            </div>
            <div class="card-footer">
              <div class="table-info">
                Affichage de {{ (incidents$ | async)?.length || 0 }} incidents
              </div>
              <div class="pagination">
                <button class="page-btn" disabled>‹</button>
                <span class="page-info">Page 1 sur 5</span>
                <button class="page-btn">›</button>
              </div>
            </div>
          </div>

          <!-- Additional Panels -->
          <div class="panels-grid">
            <div class="panel quick-actions">
              <div class="panel-header">
                <h3>Actions rapides</h3>
              </div>
              <div class="panel-body">
                <button class="quick-action-btn" routerLink="/admin/agents">
                  <span class="action-icon">👤</span>
                  Ajouter un agent
                </button>
                <button class="quick-action-btn" routerLink="/admin/reports">
                  <span class="action-icon">📋</span>
                  Créer un rapport
                </button>
                <button class="quick-action-btn" routerLink="/admin/settings">
                  <span class="action-icon">🔔</span>
                  Configurer alertes
                </button>
                <button class="quick-action-btn">
                  <span class="action-icon">📧</span>
                  Envoyer notification
                </button>
              </div>
            </div>

            <div class="panel activity-feed">
              <div class="panel-header">
                <h3>Activité récente</h3>
              </div>
              <div class="panel-body">
                <div class="activity-item">
                  <div class="activity-icon">🔒</div>
                  <div class="activity-content">
                    <p>Nouvel incident signalé par Jean Dupont</p>
                    <span class="activity-time">Il y a 2 minutes</span>
                  </div>
                </div>
                <div class="activity-item">
                  <div class="activity-icon">✅</div>
                  <div class="activity-content">
                    <p>Incident #1234 résolu par Marie Martin</p>
                    <span class="activity-time">Il y a 1 heure</span>
                  </div>
                </div>
                <div class="activity-item">
                  <div class="activity-icon">👥</div>
                  <div class="activity-content">
                    <p>Nouvel agent ajouté au système</p>
                    <span class="activity-time">Il y a 3 heures</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      height: 100vh;
      background: #f5f7fa;
    }

    .admin-dashboard {
      display: flex;
      height: 100%;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    }

    /* Sidebar Styles */
    .sidebar {
      width: 280px;
      background: linear-gradient(180deg, #1e3a8a 0%, #1e40af 100%);
      color: white;
      display: flex;
      flex-direction: column;
      box-shadow: 4px 0 20px rgba(0, 0, 0, 0.1);
      z-index: 100;
    }

    .sidebar-header {
      padding: 24px 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 24px;
    }

    .logo-icon {
      font-size: 32px;
    }

    .logo h2 {
      font-size: 18px;
      font-weight: 600;
      margin: 0;
      color: white;
    }

    .user-profile {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 10px;
    }

    .avatar {
      width: 40px;
      height: 40px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 18px;
    }

    .user-info {
      display: flex;
      flex-direction: column;
    }

    .user-name {
      font-weight: 600;
      font-size: 14px;
    }

    .user-role {
      font-size: 12px;
      opacity: 0.8;
    }

    .sidebar-menu {
      flex: 1;
      padding: 20px 0;
      display: flex;
      flex-direction: column;
    }

    .sidebar-menu ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .sidebar-menu li {
      margin: 4px 12px;
    }

    .sidebar-menu li a {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 16px;
      color: rgba(255, 255, 255, 0.8);
      text-decoration: none;
      border-radius: 8px;
      transition: all 0.3s ease;
      font-size: 14px;
      font-weight: 500;
    }

    .sidebar-menu li a:hover {
      background: rgba(255, 255, 255, 0.1);
      color: white;
    }

    .sidebar-menu li.active a {
      background: rgba(255, 255, 255, 0.15);
      color: white;
      border-left: 4px solid #3b82f6;
    }

    .menu-icon {
      font-size: 20px;
      width: 24px;
      text-align: center;
    }

    .sidebar-footer {
      padding: 20px;
      margin-top: auto;
    }

    .stats-card {
      background: rgba(255, 255, 255, 0.1);
      border-radius: 10px;
      padding: 16px;
      margin-bottom: 16px;
    }

    .stats-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
      font-size: 14px;
      opacity: 0.9;
    }

    .stats-icon {
      font-size: 18px;
    }

    .stats-content {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .stat-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13px;
    }

    .stat-label {
      opacity: 0.8;
    }

    .stat-value {
      font-weight: 600;
      color: #3b82f6;
    }

    .logout-btn {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      background: rgba(239, 68, 68, 0.2);
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .logout-btn:hover {
      background: rgba(239, 68, 68, 0.3);
    }

    .logout-icon {
      font-size: 18px;
    }

    /* Main Content Styles */
    .main-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
    }

    .main-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 32px;
      background: white;
      border-bottom: 1px solid #e5e7eb;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
    }

    .header-left h1 {
      font-size: 24px;
      font-weight: 600;
      color: #111827;
      margin: 0 0 4px 0;
    }

    .breadcrumb {
      font-size: 14px;
      color: #6b7280;
      margin: 0;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .notifications {
      position: relative;
    }

    .notification-btn {
      background: none;
      border: none;
      font-size: 20px;
      cursor: pointer;
      position: relative;
      padding: 8px;
      border-radius: 8px;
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
      font-size: 12px;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .date-display {
      font-size: 14px;
      color: #6b7280;
      padding: 8px 16px;
      background: #f9fafb;
      border-radius: 8px;
      border: 1px solid #e5e7eb;
    }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
      padding: 24px 32px;
    }

    .stat-card {
      background: white;
      border-radius: 12px;
      padding: 24px;
      display: flex;
      align-items: center;
      gap: 16px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
      transition: transform 0.2s, box-shadow 0.2s;
      border-left: 4px solid;
    }

    .stat-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 12px rgba(0, 0, 0, 0.1);
    }

    .stat-card.critical {
      border-left-color: #ef4444;
    }

    .stat-card.open {
      border-left-color: #f59e0b;
    }

    .stat-card.progress {
      border-left-color: #3b82f6;
    }

    .stat-card.resolved {
      border-left-color: #10b981;
    }

    .stat-icon {
      font-size: 32px;
      background: linear-gradient(135deg, currentColor 0%, transparent 100%);
      opacity: 0.9;
    }

    .stat-card.critical .stat-icon { color: #ef4444; }
    .stat-card.open .stat-icon { color: #f59e0b; }
    .stat-card.progress .stat-icon { color: #3b82f6; }
    .stat-card.resolved .stat-icon { color: #10b981; }

    .stat-info h3 {
      font-size: 14px;
      color: #6b7280;
      font-weight: 500;
      margin: 0 0 4px 0;
    }

    .stat-number {
      font-size: 28px;
      font-weight: 700;
      margin: 0 0 4px 0;
    }

    .stat-card.critical .stat-number { color: #ef4444; }
    .stat-card.open .stat-number { color: #f59e0b; }
    .stat-card.progress .stat-number { color: #3b82f6; }
    .stat-card.resolved .stat-number { color: #10b981; }

    .stat-change {
      font-size: 12px;
      color: #6b7280;
      margin: 0;
    }

    /* Content Area */
    .content-area {
      padding: 0 32px 32px;
      flex: 1;
    }

    .card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
      margin-bottom: 24px;
      overflow: hidden;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 24px;
      border-bottom: 1px solid #e5e7eb;
    }

    .card-header h2 {
      font-size: 18px;
      font-weight: 600;
      color: #111827;
      margin: 0;
    }

    .card-actions {
      display: flex;
      gap: 12px;
    }

    .btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-primary {
      background: #3b82f6;
      color: white;
    }

    .btn-primary:hover {
      background: #2563eb;
    }

    .btn-secondary {
      background: #f3f4f6;
      color: #374151;
    }

    .btn-secondary:hover {
      background: #e5e7eb;
    }

    .btn-icon {
      font-size: 16px;
    }

    .card-body {
      padding: 0;
    }

    .table-responsive {
      overflow-x: auto;
    }

    .incidents-table {
      width: 100%;
      border-collapse: collapse;
    }

    .incidents-table thead {
      background: #f9fafb;
    }

    .incidents-table th {
      padding: 16px 24px;
      text-align: left;
      font-size: 12px;
      font-weight: 600;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      border-bottom: 1px solid #e5e7eb;
      white-space: nowrap;
    }

    .incidents-table td {
      padding: 16px 24px;
      border-bottom: 1px solid #e5e7eb;
      vertical-align: middle;
    }

    .incidents-table tbody tr {
      transition: background 0.2s;
    }

    .incidents-table tbody tr:hover {
      background: #f9fafb;
    }

    .incident-title {
      font-weight: 500;
      color: #111827;
    }

    .incident-description {
      color: #6b7280;
      max-width: 300px;
    }

    /* Priority Badges */
    .priority-badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .priority-low {
      background: #d1fae5;
      color: #047857;
    }

    .priority-medium {
      background: #fef3c7;
      color: #92400e;
    }

    .priority-high {
      background: #fee2e2;
      color: #dc2626;
    }

    .priority-critical {
      background: #fecaca;
      color: #991b1b;
      border: 1px solid #fca5a5;
    }

    /* Status Badges - Version améliorée */
    .status-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: 500;
      white-space: nowrap;
    }

    .status-open {
      background: #fee2e2;
      color: #dc2626;
    }

    .status-in_progress {
      background: #fef3c7;
      color: #d97706;
    }

    .status-closed {
      background: #d1fae5;
      color: #047857;
    }

    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      display: inline-block;
    }

    .status-open .status-dot {
      background: #dc2626;
    }

    .status-in_progress .status-dot {
      background: #d97706;
    }

    .status-closed .status-dot {
      background: #047857;
    }

    .reported-by {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #374151;
    }

    .user-avatar-small {
      width: 32px;
      height: 32px;
      background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 600;
      font-size: 14px;
    }

    .actions {
      display: flex;
      gap: 8px;
    }

    .btn-action {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      border: 1px solid #e5e7eb;
      background: white;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 16px;
      transition: all 0.2s;
    }

    .btn-action:hover {
      transform: translateY(-1px);
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .btn-action.view:hover {
      background: #3b82f6;
      color: white;
      border-color: #3b82f6;
    }

    .btn-action.edit:hover {
      background: #10b981;
      color: white;
      border-color: #10b981;
    }

    .btn-action.delete:hover {
      background: #ef4444;
      color: white;
      border-color: #ef4444;
    }

    .loading-state {
      padding: 60px 0;
      text-align: center;
      color: #6b7280;
    }

    .spinner {
      width: 40px;
      height: 40px;
      border: 3px solid #e5e7eb;
      border-top-color: #3b82f6;
      border-radius: 50%;
      margin: 0 auto 16px;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 24px;
      border-top: 1px solid #e5e7eb;
      background: #f9fafb;
    }

    .table-info {
      font-size: 14px;
      color: #6b7280;
    }

    .pagination {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .page-btn {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      border: 1px solid #e5e7eb;
      background: white;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 16px;
      transition: all 0.2s;
    }

    .page-btn:hover:not(:disabled) {
      background: #3b82f6;
      color: white;
      border-color: #3b82f6;
    }

    .page-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .page-info {
      font-size: 14px;
      color: #6b7280;
    }

    /* Panels Grid */
    .panels-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      margin-top: 24px;
    }

    .panel {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
      overflow: hidden;
    }

    .panel-header {
      padding: 20px 24px;
      border-bottom: 1px solid #e5e7eb;
    }

    .panel-header h3 {
      font-size: 16px;
      font-weight: 600;
      color: #111827;
      margin: 0;
    }

    .panel-body {
      padding: 24px;
    }

    .quick-actions .panel-body {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
    }

    .quick-action-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 20px 12px;
      background: #f9fafb;
      border: 2px dashed #d1d5db;
      border-radius: 8px;
      color: #4b5563;
      cursor: pointer;
      transition: all 0.2s;
      gap: 8px;
      text-decoration: none;
      border: none;
      font-family: inherit;
    }

    .quick-action-btn:hover {
      background: #e5e7eb;
      border-color: #9ca3af;
    }

    .action-icon {
      font-size: 24px;
      margin-bottom: 4px;
    }

    .activity-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 16px 0;
      border-bottom: 1px solid #e5e7eb;
    }

    .activity-item:last-child {
      border-bottom: none;
    }

    .activity-icon {
      width: 32px;
      height: 32px;
      background: #f3f4f6;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
    }

    .activity-content {
      flex: 1;
    }

    .activity-content p {
      margin: 0 0 4px 0;
      color: #111827;
      font-size: 14px;
    }

    .activity-time {
      font-size: 12px;
      color: #9ca3af;
    }

    /* Responsive */
    @media (max-width: 1200px) {
      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .panels-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 768px) {
      .sidebar {
        width: 80px;
      }

      .logo h2, .user-info, .sidebar-menu span:not(.menu-icon),
      .stats-header span:not(.stats-icon), .stat-label {
        display: none;
      }

      .sidebar-menu li a {
        justify-content: center;
        padding: 16px;
      }

      .menu-icon {
        font-size: 24px;
      }

      .stats-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DashboardComponent implements OnInit, OnDestroy {
  incidents$!: Observable<Incident[]>;
  currentDate: string;

  // Propriétés pour les statistiques
  activeIncidentsCount: number = 0;
  openIncidentsCount: number = 0;
  inProgressIncidentsCount: number = 0;
  closedIncidentsCount: number = 0;
  criticalIncidentsCount: number = 0;

  private subscription!: Subscription;

  constructor(
    private firestore: Firestore,
    private router: Router,
    private authService: AuthService // ✅ AJOUTEZ CETTE LIGNE
  ) {
    // Formater la date manuellement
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
    const ref = collection(this.firestore, 'incidents');
    this.incidents$ = collectionData(ref, { idField: 'id' }) as Observable<Incident[]>;

    // Souscrire pour calculer les statistiques
    this.subscription = this.incidents$.subscribe(incidents => {
      this.calculateStatistics(incidents);
    });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  private calculateStatistics(incidents: Incident[]): void {
    this.activeIncidentsCount = incidents.filter(i => i.status !== 'closed').length;
    this.openIncidentsCount = incidents.filter(i => i.status === 'open').length;
    this.inProgressIncidentsCount = incidents.filter(i => i.status === 'in_progress').length;
    this.closedIncidentsCount = incidents.filter(i => i.status === 'closed').length;
    this.criticalIncidentsCount = incidents.filter(i => i.priority === 'critical').length;
  }

  // Méthodes utilitaires pour le template
  getShortDescription(description: string): string {
    if (!description) return '';
    return description.length > 80 ? description.substring(0, 80) + '...' : description;
  }

  getStatusLabel(status: string): string {
    switch(status) {
      case 'open': return 'Ouvert';
      case 'in_progress': return 'En cours';
      case 'closed': return 'Fermé';
      default: return status;
    }
  }

  getPriorityLabel(priority: string): string {
    switch(priority) {
      case 'low': return 'Basse';
      case 'medium': return 'Moyenne';
      case 'high': return 'Haute';
      case 'critical': return 'Critique';
      default: return priority;
    }
  }

  getInitial(name: string): string {
    if (!name) return '?';
    return name.charAt(0).toUpperCase();
  }

  // Méthodes de navigation
  viewIncidentDetail(id: string): void {
    this.router.navigate(['/admin/incidents', id]);
  }

  editIncident(id: string): void {
    this.router.navigate(['/admin/incidents', id], {
      queryParams: { edit: 'true' }
    });
  }

  async deleteIncident(id: string): Promise<void> {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet incident ?')) {
      try {
        const incidentDoc = doc(this.firestore, `incidents/${id}`);
        await deleteDoc(incidentDoc);
        alert('Incident supprimé avec succès!');
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
        alert('Erreur lors de la suppression de l\'incident. Veuillez réessayer.');
      }
    }
  }

  async logout(): Promise<void> {
    try {
      await this.authService.logout(); // ✅ Maintenant authService existe
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
      alert('Erreur lors de la déconnexion. Veuillez réessayer.');
    }
  }
}
