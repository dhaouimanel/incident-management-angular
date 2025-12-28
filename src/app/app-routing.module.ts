// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { IncidentListComponent } from './incidents/incident-list/incident-list.component';
import { CreateIncidentComponent } from './incidents/create-incident/create-incident.component';
import { IncidentDetailComponent } from './incidents/incident-detail/incident-detail.component';
import { AdminGuard } from './guards/admin.guard';
import { AgentGuard } from './guards/agent.guard';
import { Landing } from './landing/landing';
import { AgentProfileComponent } from './agent/agent-profile/agent-profile.component'; // À créer
import { AgentReportsComponent } from './agent/agent-reports/agent-reports.component'; // À créer
import { FeaturesComponent } from './features/features.component';
import { ContactComponent } from './contact/contact.component';

export const routes: Routes = [
  { path: '', component: Landing },

  // Auth
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
   { path: 'features', component: FeaturesComponent },
  { path: 'contact', component: ContactComponent },

  // Agent Routes avec Layout
  {
    path: 'agent',
    loadComponent: () =>
      import('./agent/agent-layout/agent-layout.component').then(m => m.AgentLayoutComponent),
    canActivate: [AgentGuard],
    children: [
      { path: 'incidents', component: IncidentListComponent },
      { path: 'incidents/create', component: CreateIncidentComponent },
      { path: 'incidents/:id', component: IncidentDetailComponent },
      { path: 'profile', component: AgentProfileComponent },
      { path: 'reports', component: AgentReportsComponent },
      { path: '', redirectTo: 'incidents', pathMatch: 'full' }
    ]
  },

  // Admin Routes
  {
    path: 'admin/dashboard',
    loadComponent: () =>
      import('./admin/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [AdminGuard]
  },
  {
    path: 'admin/incidents',
    loadComponent: () =>
      import('./admin/incidents/admin-incident-list.component').then(m => m.AdminIncidentListComponent),
    canActivate: [AdminGuard]
  },
  {
    path: 'admin/incidents/:id',
    loadComponent: () =>
      import('./incidents/incident-detail/incident-detail.component').then(m => m.IncidentDetailComponent),
    canActivate: [AdminGuard]
  },
  {
    path: 'admin/agents',
    loadComponent: () =>
      import('./admin/agents/agent-list.component').then(m => m.AgentListComponent),
    canActivate: [AdminGuard]
  },
  {
    path: 'admin/reports',
    loadComponent: () =>
      import('./admin/reports/reports.component').then(m => m.ReportsComponent),
    canActivate: [AdminGuard]
  },

  // Redirection pour les routes inconnues
  { path: '**', redirectTo: '' }
];
