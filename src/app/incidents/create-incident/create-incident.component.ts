import { Component, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { provideFirestore, addDoc, collection, Firestore } from '@angular/fire/firestore';

interface Incident {
  title: string;
  description: string;
  location: string;
  status: 'open' | 'in_progress' | 'closed';
  createdAt: Date;
  reportedBy: string;
  photoUrl?: string;
}

@Component({
  selector: 'app-create-incident',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-incident.component.html'
})
export class CreateIncidentComponent {
  incident: Incident = {
    title: '',
    description: '',
    location: '',
    status: 'open',
    createdAt: new Date(),
    reportedBy: 'Agent1'
  };

  constructor(
    private firestore: Firestore,
    private router: Router,
    private ngZone: NgZone
  ) {}

  async submitIncident() {
    try {
      const incidentsRef = collection(this.firestore, 'incidents');
      await addDoc(incidentsRef, this.incident);

      alert('Incident déclaré avec succès !');

      // CORRECTION ICI : Rediriger vers /agent/incidents au lieu de /incidents
      this.ngZone.run(() => this.router.navigate(['/agent/incidents']));
      // OU utiliser navigateByUrl pour être plus explicite :
      // this.ngZone.run(() => this.router.navigateByUrl('/agent/incidents'));
    } catch (error) {
      console.error(error);
      alert('Erreur lors de la déclaration de l\'incident.');
    }
  }
}
