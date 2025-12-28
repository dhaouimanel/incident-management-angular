// src/app/admin/reports/reports.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Firestore, collectionData, collection } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

type IncidentStatus = 'open' | 'in_progress' | 'closed';

interface Incident {
  title: string;
  description: string;
  status: IncidentStatus;
  reportedBy: string;
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h2>Statistiques des incidents</h2>
      <canvas id="statusChart"></canvas>
    </div>
  `,
  styles: [`
    .container {
      max-width: 800px;
      margin: 50px auto;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      text-align: center;
      padding: 0 20px;
    }

    h2 {
      color: #007bff;
      margin-bottom: 30px;
      border-bottom: 2px solid #007bff;
      display: inline-block;
      padding-bottom: 5px;
    }

    canvas {
      max-width: 100%;
      background-color: #f9f9f9;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
  `]
})
export class ReportsComponent implements OnInit {
  incidents$!: Observable<Incident[]>;

  constructor(private firestore: Firestore) {}

  ngOnInit(): void {
    const ref = collection(this.firestore, 'incidents');
    this.incidents$ = collectionData(ref, { idField: 'id' }) as Observable<Incident[]>;

    this.incidents$.subscribe(incidents => {
      const counts: Record<IncidentStatus, number> = { open: 0, in_progress: 0, closed: 0 };

      incidents.forEach(i => {
        counts[i.status]++;
      });

      new Chart('statusChart', {
        type: 'doughnut',
        data: {
          labels: ['Open', 'In Progress', 'Closed'],
          datasets: [{
            data: [counts.open, counts.in_progress, counts.closed],
            backgroundColor: ['#3b82f6','#facc15','#10b981']
          }]
        },
        options: {
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                font: { size: 14 }
              }
            }
          }
        }
      });
    });
  }
}
