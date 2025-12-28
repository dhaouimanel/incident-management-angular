// src/app/agent/agent-profile/agent-profile.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../shared/services/auth.service';
import { Firestore, doc, getDoc, updateDoc } from '@angular/fire/firestore';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-agent-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="profile-container">
      <div class="card">
        <div class="card-header">
          <h2>Mon Profil</h2>
          <div class="role-badge" [class]="'role-' + (userRole || 'agent')">
            {{ userRole === 'admin' ? '👑 Administrateur' : '👨‍💼 Agent' }}
          </div>
        </div>

        <div class="card-body">
          <div *ngIf="loading" class="loading-spinner">
            <div class="spinner"></div>
            <p>Chargement du profil...</p>
          </div>

          <form *ngIf="!loading" [formGroup]="profileForm" (ngSubmit)="updateProfile()" class="profile-form">
            <div class="form-group">
              <label for="email">Email</label>
              <input
                type="email"
                id="email"
                formControlName="email"
                readonly
                class="readonly-input"
              >
              <div class="form-info">L'email ne peut pas être modifié</div>
            </div>

            <div class="form-group">
              <label for="displayName">Nom d'affichage</label>
              <input
                type="text"
                id="displayName"
                formControlName="displayName"
                placeholder="Votre nom complet"
              >
              <div *ngIf="profileForm.get('displayName')?.touched && profileForm.get('displayName')?.invalid" class="error-messages">
                <small *ngIf="profileForm.get('displayName')?.errors?.['required']">❌ Nom requis</small>
              </div>
            </div>

            <div class="form-group">
              <label for="phone">Téléphone</label>
              <input
                type="tel"
                id="phone"
                formControlName="phone"
                placeholder="+33 6 12 34 56 78"
              >
              <div *ngIf="profileForm.get('phone')?.touched && profileForm.get('phone')?.invalid" class="error-messages">
                <small *ngIf="profileForm.get('phone')?.errors?.['pattern']">❌ Format de téléphone invalide</small>
              </div>
            </div>

            <div class="form-group">
              <label for="department">Département</label>
              <input
                type="text"
                id="department"
                formControlName="department"
                placeholder="Votre département"
              >
            </div>

            <div class="form-group">
              <label for="badge">Numéro de badge</label>
              <input
                type="text"
                id="badge"
                formControlName="badge"
                placeholder="Votre numéro de badge"
                readonly
                class="readonly-input"
              >
              <div class="form-info">Le badge est attribué automatiquement</div>
            </div>

            <div class="form-group">
              <label for="createdAt">Date d'inscription</label>
              <input
                type="text"
                id="createdAt"
                [value]="createdAt | date:'dd/MM/yyyy HH:mm'"
                readonly
                class="readonly-input"
              >
            </div>

            <div *ngIf="error" class="error-alert">
              ⚠️ {{ error }}
            </div>

            <div *ngIf="successMessage" class="success-alert">
              ✅ {{ successMessage }}
            </div>

            <div class="form-actions">
              <button
                type="button"
                class="btn btn-secondary"
                (click)="loadUserData()"
                [disabled]="updating"
              >
                Annuler
              </button>
              <button
                type="submit"
                class="btn btn-primary"
                [disabled]="profileForm.invalid || updating || !profileForm.dirty"
              >
                <span *ngIf="!updating">Mettre à jour</span>
                <span *ngIf="updating">
                  <span class="spinner-btn"></span> Mise à jour...
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }

    .card {
      background: white;
      border-radius: 16px;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
      overflow: hidden;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .card:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
    }

    .card-header {
      padding: 24px 32px;
      border-bottom: 1px solid #e5e7eb;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .card-header h2 {
      font-size: 24px;
      font-weight: 700;
      margin: 0;
      color: white;
    }

    .role-badge {
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .role-admin {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    }

    .role-agent {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    }

    .card-body {
      padding: 32px;
    }

    .loading-spinner {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 60px 20px;
      color: #6b7280;
    }

    .loading-spinner .spinner {
      width: 50px;
      height: 50px;
      border: 3px solid #e5e7eb;
      border-top-color: #4facfe;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: 20px;
    }

    .profile-form {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    label {
      font-size: 14px;
      font-weight: 600;
      color: #374151;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    input {
      padding: 14px 16px;
      border: 2px solid #e5e7eb;
      border-radius: 10px;
      font-size: 15px;
      background: #f9fafb;
      transition: all 0.3s ease;
    }

    input:focus {
      outline: none;
      border-color: #4facfe;
      background: white;
      box-shadow: 0 0 0 3px rgba(79, 172, 254, 0.2);
    }

    .readonly-input {
      background: #f3f4f6;
      color: #6b7280;
      cursor: not-allowed;
      border-color: #d1d5db;
    }

    .form-info {
      font-size: 12px;
      color: #9ca3af;
      font-style: italic;
      margin-top: 4px;
    }

    .error-messages small {
      display: block;
      color: #ef4444;
      font-size: 13px;
      font-weight: 500;
      margin-top: 4px;
    }

    .error-alert {
      background: linear-gradient(135deg, #fed7d7 0%, #feb2b2 100%);
      border-left: 4px solid #ef4444;
      color: #7f1d1d;
      padding: 16px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 500;
      animation: slideIn 0.3s ease;
    }

    .success-alert {
      background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
      border-left: 4px solid #10b981;
      color: #065f46;
      padding: 16px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 500;
      animation: slideIn 0.3s ease;
    }

    .form-actions {
      display: flex;
      gap: 16px;
      justify-content: flex-end;
      margin-top: 32px;
      padding-top: 24px;
      border-top: 1px solid #e5e7eb;
    }

    .btn {
      padding: 14px 28px;
      border: none;
      border-radius: 10px;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .btn-primary {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(79, 172, 254, 0.4);
    }

    .btn-secondary {
      background: #f3f4f6;
      color: #374151;
    }

    .btn-secondary:hover:not(:disabled) {
      background: #e5e7eb;
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none !important;
      box-shadow: none !important;
    }

    .spinner-btn {
      display: inline-block;
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      border-top-color: white;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateX(-10px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @media (max-width: 768px) {
      .profile-container {
        padding: 16px;
      }

      .card-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
        padding: 20px 24px;
      }

      .card-body {
        padding: 24px;
      }

      .form-actions {
        flex-direction: column;
      }

      .btn {
        width: 100%;
        justify-content: center;
      }
    }

    @media (max-width: 480px) {
      .card-header h2 {
        font-size: 20px;
      }

      .role-badge {
        font-size: 12px;
        padding: 6px 12px;
      }

      input {
        padding: 12px 14px;
        font-size: 14px;
      }
    }
  `]
})
export class AgentProfileComponent implements OnInit, OnDestroy {
  profileForm!: FormGroup;
  loading = true;
  updating = false;
  error: string | null = null;
  successMessage: string | null = null;
  userRole: string | null = null;
  createdAt: Date | null = null;

  private authSub!: Subscription;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private firestore: Firestore
  ) {
    this.initializeForm();
  }

  ngOnInit() {
    this.loadUserData();
  }

  ngOnDestroy() {
    if (this.authSub) {
      this.authSub.unsubscribe();
    }
  }

  private initializeForm() {
    this.profileForm = this.fb.group({
      email: [{ value: '', disabled: true }, [Validators.required, Validators.email]],
      displayName: ['', [Validators.required]],
      phone: ['', [Validators.pattern(/^(\+?\d{1,4}[\s-]?)?(\(?\d{1,4}\)?[\s-]?)?[\d\s-]{8,}$/)]],
      department: [''],
      badge: [{ value: '', disabled: true }],
      role: [{ value: '', disabled: true }]
    });
  }

  async loadUserData() {
    this.loading = true;
    this.error = null;

    try {
      const currentUser = await this.authService.getCurrentUser();

      if (!currentUser) {
        this.error = 'Aucun utilisateur connecté';
        this.loading = false;
        return;
      }

      // Récupérer les données depuis Firestore
      const userRef = doc(this.firestore, `users/${currentUser.uid}`);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const userData = userSnap.data();
        this.userRole = userData['role'] || null;
        this.createdAt = userData['createdAt']?.toDate() || new Date();

        // Générer un numéro de badge basé sur l'UID
        const badgeNumber = `AG-${currentUser.uid.substring(0, 8).toUpperCase()}`;

        // Mettre à jour le formulaire
        this.profileForm.patchValue({
          email: currentUser.email || '',
          displayName: userData['displayName'] || currentUser.email?.split('@')[0] || '',
          phone: userData['phone'] || '',
          department: userData['department'] || '',
          badge: badgeNumber,
          role: this.userRole
        });

        // Marquer le formulaire comme non modifié
        this.profileForm.markAsPristine();
      } else {
        this.error = 'Profil utilisateur non trouvé dans la base de données';
      }
    } catch (err: any) {
      console.error('Erreur lors du chargement du profil:', err);
      this.error = err.message || 'Erreur lors du chargement du profil';
    } finally {
      this.loading = false;
    }
  }

  async updateProfile() {
    if (this.profileForm.invalid || this.profileForm.pristine) {
      return;
    }

    this.updating = true;
    this.error = null;
    this.successMessage = null;

    try {
      const currentUser = await this.authService.getCurrentUser();

      if (!currentUser) {
        throw new Error('Aucun utilisateur connecté');
      }

      const updateData: any = {
        displayName: this.profileForm.get('displayName')?.value,
        phone: this.profileForm.get('phone')?.value,
        department: this.profileForm.get('department')?.value,
        updatedAt: new Date()
      };

      // Nettoyer les champs vides
      Object.keys(updateData).forEach(key => {
        if (updateData[key] === null || updateData[key] === undefined || updateData[key] === '') {
          delete updateData[key];
        }
      });

      const userRef = doc(this.firestore, `users/${currentUser.uid}`);
      await updateDoc(userRef, updateData);

      this.successMessage = 'Profil mis à jour avec succès!';
      this.profileForm.markAsPristine();

      // Masquer le message de succès après 5 secondes
      setTimeout(() => {
        this.successMessage = null;
      }, 5000);

    } catch (err: any) {
      console.error('Erreur lors de la mise à jour du profil:', err);
      this.error = err.message || 'Erreur lors de la mise à jour du profil';
    } finally {
      this.updating = false;
    }
  }
}
