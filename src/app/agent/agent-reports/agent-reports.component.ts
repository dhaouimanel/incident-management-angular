// src/app/agent/agent-reports/agent-reports.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-agent-reports',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="reports-container">
      <div class="card">
        <div class="card-header">
          <h2>Mes Rapports</h2>
          <button class="btn btn-primary">Générer un rapport</button>
        </div>
        <div class="card-body">
          <div class="reports-grid">
            <div class="report-card">
              <div class="report-icon">📅</div>
              <div class="report-info">
                <h3>Rapport Hebdomadaire</h3>
                <p>Dernier rapport: 10/12/2024</p>
                <button class="btn btn-secondary">Voir</button>
              </div>
            </div>
            <div class="report-card">
              <div class="report-icon">📊</div>
              <div class="report-info">
                <h3>Statistiques Mensuelles</h3>
                <p>Novembre 2024 - 42 incidents</p>
                <button class="btn btn-secondary">Voir</button>
              </div>
            </div>
            <div class="report-card">
              <div class="report-icon">📈</div>
              <div class="report-info">
                <h3>Performances</h3>
                <p>Taux de résolution: 87%</p>
                <button class="btn btn-secondary">Voir</button>
              </div>
            </div>
            <div class="report-card">
              <div class="report-icon">📋</div>
              <div class="report-info">
                <h3>Rapports Archivés</h3>
                <p>12 rapports disponibles</p>
                <button class="btn btn-secondary">Voir</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .reports-container {
      width: 100%;
    }

    .card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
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
      font-size: 20px;
      font-weight: 600;
      color: #111827;
      margin: 0;
    }

    .btn {
      padding: 10px 16px;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-primary {
      background: #10b981;
      color: white;
    }

    .btn-primary:hover {
      background: #059669;
    }

    .btn-secondary {
      background: #f3f4f6;
      color: #374151;
    }

    .btn-secondary:hover {
      background: #e5e7eb;
    }

    .card-body {
      padding: 24px;
    }

    .reports-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 20px;
    }

    .report-card {
      background: #f9fafb;
      border-radius: 10px;
      padding: 20px;
      display: flex;
      align-items: center;
      gap: 16px;
      border: 1px solid #e5e7eb;
      transition: all 0.2s;
    }

    .report-card:hover {
      background: white;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    }

    .report-icon {
      font-size: 32px;
      background: #e0f2fe;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .report-info {
      flex: 1;
    }

    .report-info h3 {
      font-size: 16px;
      font-weight: 600;
      color: #111827;
      margin: 0 0 8px 0;
    }

    .report-info p {
      font-size: 14px;
      color: #6b7280;
      margin: 0 0 12px 0;
    }

    @media (max-width: 768px) {
      .card-header {
        flex-direction: column;
        gap: 16px;
        align-items: stretch;
      }

      .reports-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AgentReportsComponent {}
