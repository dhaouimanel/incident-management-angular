import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="contact-container">
      <div class="contact-header">
        <h1>Contact</h1>
        <p class="subtitle">Nous sommes là pour vous aider. Contactez-nous pour toute question ou assistance.</p>
      </div>

      <div class="contact-content">
        <div class="contact-info">
          <div class="info-card">
            <div class="info-icon">📧</div>
            <h3>Email</h3>
            <p>support@incidentmanager.com</p>
          </div>

          <div class="info-card">
            <div class="info-icon">📱</div>
            <h3>Téléphone</h3>
            <p>+33 1 23 45 67 89</p>
          </div>

          <div class="info-card">
            <div class="info-icon">🏢</div>
            <h3>Adresse</h3>
            <p>123 Rue de l'Innovation<br>75000 Paris, France</p>
          </div>

          <div class="info-card">
            <div class="info-icon">⏰</div>
            <h3>Horaires</h3>
            <p>Lun - Ven: 9h - 18h<br>Sam: 10h - 14h</p>
          </div>
        </div>

        <div class="contact-form-container">
          <h2>Envoyez-nous un message</h2>
          <form class="contact-form" (ngSubmit)="onSubmit()" #contactForm="ngForm">
            <div class="form-group">
              <label for="name">Nom complet</label>
              <input
                type="text"
                id="name"
                [(ngModel)]="formData.name"
                name="name"
                required
                placeholder="Votre nom"
              >
            </div>

            <div class="form-group">
              <label for="email">Email</label>
              <input
                type="email"
                id="email"
                [(ngModel)]="formData.email"
                name="email"
                required
                placeholder="votre@email.com"
              >
            </div>

            <div class="form-group">
              <label for="subject">Sujet</label>
              <input
                type="text"
                id="subject"
                [(ngModel)]="formData.subject"
                name="subject"
                required
                placeholder="Sujet de votre message"
              >
            </div>

            <div class="form-group">
              <label for="message">Message</label>
              <textarea
                id="message"
                [(ngModel)]="formData.message"
                name="message"
                rows="5"
                required
                placeholder="Décrivez votre demande en détails..."
              ></textarea>
            </div>

            <button
              type="submit"
              class="submit-btn"
              [disabled]="!contactForm.form.valid || isLoading"
            >
              <span *ngIf="!isLoading">Envoyer le message</span>
              <span *ngIf="isLoading">Envoi en cours...</span>
            </button>

            <p *ngIf="successMessage" class="success-message">{{ successMessage }}</p>
            <p *ngIf="errorMessage" class="error-message">{{ errorMessage }}</p>
          </form>
        </div>
      </div>

      <div class="faq-section">
        <h2>Questions Fréquentes</h2>
        <div class="faq-grid">
          <div class="faq-item">
            <h3>Comment créer un compte ?</h3>
            <p>Cliquez sur "S'inscrire" en haut de la page et remplissez le formulaire d'inscription. Vous recevrez un email de confirmation.</p>
          </div>
          <div class="faq-item">
            <h3>Puis-je essayer gratuitement ?</h3>
            <p>Oui, notre plan gratuit permet de gérer jusqu'à 10 incidents simultanément avec toutes les fonctionnalités essentielles.</p>
          </div>
          <div class="faq-item">
            <h3>Comment obtenir de l'aide technique ?</h3>
            <p>Notre équipe support est disponible par email et téléphone durant les horaires d'ouverture. Réponse garantie sous 24h.</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .contact-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 3rem 2rem;
      min-height: calc(100vh - 72px);
    }

    .contact-header {
      text-align: center;
      margin-bottom: 4rem;
    }

    .contact-header h1 {
      font-size: 3rem;
      font-weight: 800;
      color: #0f172a;
      margin-bottom: 1rem;
      background: linear-gradient(135deg, #1e293b 0%, #475569 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .subtitle {
      font-size: 1.25rem;
      color: #64748b;
      max-width: 600px;
      margin: 0 auto;
      line-height: 1.6;
    }

    .contact-content {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 4rem;
      margin-bottom: 4rem;
    }

    .contact-info {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }

    .info-card {
      background: white;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
      border: 1px solid #f1f5f9;
      transition: all 0.3s ease;
    }

    .info-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.08);
      border-color: #e2e8f0;
    }

    .info-icon {
      font-size: 2rem;
      margin-bottom: 1rem;
    }

    .info-card h3 {
      font-size: 1.125rem;
      font-weight: 600;
      color: #1e293b;
      margin-bottom: 0.5rem;
    }

    .info-card p {
      color: #64748b;
      line-height: 1.6;
      font-size: 0.875rem;
    }

    .contact-form-container {
      background: white;
      padding: 2.5rem;
      border-radius: 16px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
      border: 1px solid #f1f5f9;
    }

    .contact-form-container h2 {
      font-size: 1.75rem;
      font-weight: 700;
      color: #1e293b;
      margin-bottom: 2rem;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-group label {
      display: block;
      font-size: 0.875rem;
      font-weight: 500;
      color: #475569;
      margin-bottom: 0.5rem;
    }

    .form-group input,
    .form-group textarea {
      width: 100%;
      padding: 0.75rem 1rem;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      font-size: 0.875rem;
      color: #1e293b;
      transition: all 0.2s ease;
    }

    .form-group input:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }

    .form-group input::placeholder,
    .form-group textarea::placeholder {
      color: #94a3b8;
    }

    .submit-btn {
      width: 100%;
      padding: 0.875rem;
      background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .submit-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 16px rgba(59, 130, 246, 0.3);
    }

    .submit-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .success-message {
      color: #059669;
      font-size: 0.875rem;
      margin-top: 1rem;
      text-align: center;
    }

    .error-message {
      color: #dc2626;
      font-size: 0.875rem;
      margin-top: 1rem;
      text-align: center;
    }

    .faq-section {
      margin-top: 4rem;
      padding-top: 4rem;
      border-top: 1px solid #e2e8f0;
    }

    .faq-section h2 {
      font-size: 2rem;
      font-weight: 700;
      color: #1e293b;
      text-align: center;
      margin-bottom: 3rem;
    }

    .faq-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }

    .faq-item {
      background: white;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
      border: 1px solid #f1f5f9;
    }

    .faq-item h3 {
      font-size: 1.125rem;
      font-weight: 600;
      color: #1e293b;
      margin-bottom: 1rem;
    }

    .faq-item p {
      color: #64748b;
      line-height: 1.6;
      font-size: 0.875rem;
    }

    @media (max-width: 1024px) {
      .contact-content {
        grid-template-columns: 1fr;
        gap: 3rem;
      }

      .contact-info {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .contact-container {
        padding: 2rem 1rem;
      }

      .contact-header h1 {
        font-size: 2.5rem;
      }

      .contact-info {
        grid-template-columns: 1fr;
      }

      .contact-form-container {
        padding: 1.5rem;
      }

      .faq-section h2 {
        font-size: 1.75rem;
      }

      .faq-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 480px) {
      .contact-header h1 {
        font-size: 2rem;
      }

      .subtitle {
        font-size: 1.125rem;
      }

      .faq-section h2 {
        font-size: 1.5rem;
      }
    }
  `]
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  isLoading = false;
  successMessage = '';
  errorMessage = '';

  onSubmit() {
    this.isLoading = true;
    this.successMessage = '';
    this.errorMessage = '';

    // Simulation d'envoi
    setTimeout(() => {
      console.log('Message envoyé:', this.formData);
      this.successMessage = 'Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.';
      this.formData = { name: '', email: '', subject: '', message: '' };
      this.isLoading = false;
    }, 1500);
  }
}
