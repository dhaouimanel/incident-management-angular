// src/app/admin/agents/agent-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Firestore, collectionData, collection, addDoc, doc, deleteDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agent-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>Gestion des agents</h2>
      <form (ngSubmit)="addAgent()">
        <input type="text" placeholder="Nom de l'agent" [(ngModel)]="newAgent.name" name="name" required>
        <select [(ngModel)]="newAgent.role" name="role">
          <option value="agent">Agent</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit">Ajouter agent</button>
      </form>

      <table *ngIf="agents$ | async as agents; else loading">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Rôle</th>
            <th>Supprimer</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let agent of agents">
            <td>{{ agent.name }}</td>
            <td>{{ agent.role }}</td>
            <td>
              <button (click)="deleteAgent(agent.id)">Supprimer</button>
            </td>
          </tr>
        </tbody>
      </table>

      <ng-template #loading><p>Chargement...</p></ng-template>
    </div>
  `,
  styles: [`
    .container {
      max-width: 900px;
      margin: 40px auto;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    h2 {
      text-align: center;
      color: #333;
      margin-bottom: 20px;
    }

    form {
      display: flex;
      justify-content: center;
      gap: 10px;
      margin-bottom: 30px;
      flex-wrap: wrap;
    }

    form input,
    form select {
      padding: 8px 12px;
      border: 1px solid #ccc;
      border-radius: 6px;
      font-size: 14px;
      transition: 0.3s;
    }

    form input:focus,
    form select:focus {
      border-color: #007bff;
      outline: none;
    }

    form button {
      padding: 8px 16px;
      background-color: #007bff;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-weight: bold;
      transition: 0.3s;
    }

    form button:hover {
      background-color: #0056b3;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      border-radius: 8px;
      overflow: hidden;
    }

    thead {
      background-color: #007bff;
      color: white;
      text-align: left;
    }

    thead th {
      padding: 12px;
    }

    tbody td {
      padding: 12px;
      border-bottom: 1px solid #ddd;
    }

    tbody tr:hover {
      background-color: #f1f1f1;
    }

    tbody button {
      padding: 5px 10px;
      background-color: #dc3545;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      transition: 0.3s;
    }

    tbody button:hover {
      background-color: #a71d2a;
    }

    ng-template p {
      text-align: center;
      font-style: italic;
      color: #555;
    }
  `]
})
export class AgentListComponent implements OnInit {
  agents$!: Observable<any[]>;
  newAgent = { name: '', role: 'agent' };

  constructor(private firestore: Firestore) {}

  ngOnInit(): void {
    const ref = collection(this.firestore, 'users');
    this.agents$ = collectionData(ref, { idField: 'id' });
  }

  async addAgent() {
    const ref = collection(this.firestore, 'users');
    await addDoc(ref, this.newAgent);
    this.newAgent = { name: '', role: 'agent' };
  }

  async deleteAgent(id: string) {
    const docRef = doc(this.firestore, `users/${id}`);
    await deleteDoc(docRef);
  }
}
