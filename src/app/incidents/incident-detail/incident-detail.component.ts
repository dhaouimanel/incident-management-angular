import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IncidentService } from '../../shared/services/incident.service';
import { Firestore, doc, updateDoc, docData } from '@angular/fire/firestore';
import { Incident } from '../../shared/models/incident.model';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-incident-detail',
  templateUrl: './incident-detail.component.html',
  //styleUrls: ['./incident-detail.component.scss'],
  standalone:true,
  imports: [CommonModule, FormsModule, RouterModule],
})
export class IncidentDetailComponent implements OnInit {
  incidentId: string | null = null;
  incident$: Observable<Incident> | undefined;

  constructor(private route: ActivatedRoute, private firestore: Firestore) {}

  ngOnInit(): void {
    this.incidentId = this.route.snapshot.paramMap.get('id');
    if (this.incidentId) {
      const docRef = doc(this.firestore, `incidents/${this.incidentId}`);
      this.incident$ = docData(docRef) as Observable<Incident>;
    }
  }

  updateStatus(newStatus: 'open' | 'in_progress' | 'closed') {
    if (!this.incidentId) return;
    const docRef = doc(this.firestore, `incidents/${this.incidentId}`);
    updateDoc(docRef, { status: newStatus });
  }
}
