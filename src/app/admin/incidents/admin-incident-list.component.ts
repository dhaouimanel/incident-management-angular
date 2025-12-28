// src/app/admin/incidents/admin-incident-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Firestore, collectionData, collection, doc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface Incident {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in_progress' | 'closed';
  reportedBy: string;
}

@Component({
  selector: 'app-admin-incident-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
template: `
  <div class="container">
    <h2>Liste des incidents (Admin)</h2>

    <table *ngIf="incidents$ | async as incidents; else loading">
      <thead>
        <tr>
          <th>Titre</th>
          <th>Description</th>
          <th>Status</th>
          <th>Déclaré par</th>
          <th>Modifier Status</th>
        </tr>
      </thead>

      <tbody>
        <tr *ngFor="let incident of incidents">
          <td>{{ incident.title }}</td>
          <td>{{ incident.description }}</td>
          <td>
            <span class="status-badge" [ngClass]="incident.status">
              {{ incident.status }}
            </span>
          </td>
          <td>{{ incident.reportedBy }}</td>

          <td>
            <select [(ngModel)]="incident.status"
                    (change)="updateStatus(incident.id, incident.status)">
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>
          </td>
        </tr>
      </tbody>
    </table>

    <ng-template #loading>
      <p>Chargement des incidents...</p>
    </ng-template>
  </div>
`,
styles: [`
  .container {
    max-width: 1200px;
    margin: 50px auto;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    padding: 0 20px;
  }

  h2 {
    color: #007bff;
    text-align: center;
    margin-bottom: 25px;
    font-size: 28px;
    border-bottom: 3px solid #007bff;
    display: inline-block;
    padding-bottom: 6px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    box-shadow: 0 10px 30px rgba(0,0,0,0.25);
    border-radius: 12px;
    overflow: hidden;
    background: white;
  }

  thead {
    background-color: #007bff;
    color: white;
    text-align: left;
    font-size: 16px;
  }

  thead th {
    padding: 16px 20px;
  }

  tbody td {
    padding: 18px 20px;
    border-bottom: 1px solid #e2e2e2;
    font-size: 15px;
  }

  tbody tr:hover {
    background-color: #f8fafc;
  }

  /* Badges couleurs */
  .status-badge {
    padding: 6px 12px;
    border-radius: 8px;
    font-weight: bold;
    text-transform: capitalize;
    font-size: 13px;
  }

  .open {
    background: #ffe5e5;
    color: #dc3545;
    border: 1px solid #dc3545;
  }

  .in_progress {
    background: #fff5d6;
    color: #ff9500;
    border: 1px solid #ff9500;
  }

  .closed {
    background: #e6ffe9;
    color: #28a745;
    border: 1px solid #28a745;
  }

  select {
    padding: 10px 14px;
    border-radius: 8px;
    border: 1px solid #ccc;
    font-size: 14px;
    transition: 0.3s;
    cursor: pointer;
  }

  select:focus {
    border-color: #007bff;
    outline: none;
    box-shadow: 0 0 8px rgba(0,123,255,0.3);
  }

  ng-template p {
    text-align: center;
    font-style: italic;
    color: #555;
  }
`]

})
export class AdminIncidentListComponent implements OnInit {
  incidents$!: Observable<Incident[]>;

  constructor(private firestore: Firestore) {}

  ngOnInit(): void {
    const ref = collection(this.firestore, 'incidents');
    this.incidents$ = collectionData(ref, { idField: 'id' }) as Observable<Incident[]>;
  }

  async updateStatus(id: string, status: 'open' | 'in_progress' | 'closed') {
    const docRef = doc(this.firestore, `incidents/${id}`);
    await updateDoc(docRef, { status });
  }
}
