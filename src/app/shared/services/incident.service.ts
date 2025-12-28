import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, doc, updateDoc, Timestamp } from '@angular/fire/firestore';
import { Incident } from '../models/incident.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IncidentService {
  constructor(private firestore: Firestore) {}

  // Créer un incident avec Timestamp
  createIncident(incident: Incident) {
    const incidentsRef = collection(this.firestore, 'incidents');
    return addDoc(incidentsRef, incident);
  }


  getIncidents(): Observable<Incident[]> {
    const incidentsRef = collection(this.firestore, 'incidents');
    return collectionData(incidentsRef, { idField: 'id' }) as Observable<Incident[]>;
  }

  // Mettre à jour un incident
  updateIncident(id: string, data: Partial<Incident>) {
    const docRef = doc(this.firestore, `incidents/${id}`);
    return updateDoc(docRef, data);
  }
}
