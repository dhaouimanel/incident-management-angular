import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // ← indispensable
import { Firestore, collection, collectionData } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-incident-list',
  standalone: true,
  imports: [CommonModule, RouterModule], // ← RouterModule ici aussi
  templateUrl: './incident-list.component.html',
})
export class IncidentListComponent implements OnInit {
  incidents$!: Observable<any[]>;

  constructor(private firestore: Firestore) {}

  ngOnInit(): void {
    const ref = collection(this.firestore, 'incidents');
    this.incidents$ = collectionData(ref, { idField: 'id' });
  }
}
