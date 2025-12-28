import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="features-container">
      <div class="features-header">
        <h1>Fonctionnalités</h1>
        <p class="subtitle">Découvrez toutes les fonctionnalités de notre plateforme de gestion d'incidents</p>
      </div>

      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">📋</div>
          <h3>Gestion d'Incidents</h3>
          <p>Créez, suivez et gérez tous vos incidents depuis une interface centralisée. Attribuez des priorités et suivez l'évolution en temps réel.</p>
        </div>

        <div class="feature-card">
          <div class="feature-icon">👮</div>
          <h3>Rôles et Permissions</h3>
          <p>Système de rôles complet : Agents pour déclarer et suivre, Administrateurs pour superviser et analyser.</p>
        </div>

        <div class="feature-card">
          <div class="feature-icon">📊</div>
          <h3>Tableaux de Bord</h3>
          <p>Visualisez vos métriques avec des graphiques interactifs et des rapports détaillés pour une prise de décision éclairée.</p>
        </div>

        <div class="feature-card">
          <div class="feature-icon">🔔</div>
          <h3>Notifications en Temps Réel</h3>
          <p>Recevez des alertes instantanées pour les nouveaux incidents et les changements d'état importants.</p>
        </div>

        <div class="feature-card">
          <div class="feature-icon">📱</div>
          <h3>Responsive Design</h3>
          <p>Accédez à votre tableau de bord depuis n'importe quel appareil : ordinateur, tablette ou smartphone.</p>
        </div>

        <div class="feature-card">
          <div class="feature-icon">🔒</div>
          <h3>Sécurité Avancée</h3>
          <p>Protégez vos données avec l'authentification sécurisée et le chiffrement des communications.</p>
        </div>
      </div>

      <div class="features-cta">
        <h2>Prêt à commencer ?</h2>
        <p>Rejoignez notre plateforme et transformez votre gestion d'incidents dès aujourd'hui.</p>
        <div class="cta-buttons">
          <a routerLink="/register" class="btn-primary">S'inscrire gratuitement</a>
          <a routerLink="/login" class="btn-secondary">Se connecter</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .features-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 3rem 2rem;
      min-height: calc(100vh - 72px);
    }

    .features-header {
      text-align: center;
      margin-bottom: 4rem;
    }

    .features-header h1 {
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

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 2rem;
      margin-bottom: 4rem;
    }

    .feature-card {
      background: white;
      padding: 2rem;
      border-radius: 16px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
      border: 1px solid #f1f5f9;
      transition: all 0.3s ease;
    }

    .feature-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08);
      border-color: #e2e8f0;
    }

    .feature-icon {
      font-size: 3rem;
      margin-bottom: 1.5rem;
    }

    .feature-card h3 {
      font-size: 1.5rem;
      font-weight: 600;
      color: #1e293b;
      margin-bottom: 1rem;
    }

    .feature-card p {
      color: #64748b;
      line-height: 1.6;
      font-size: 1rem;
    }

    .features-cta {
      text-align: center;
      padding: 4rem;
      background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
      border-radius: 20px;
      margin-top: 2rem;
    }

    .features-cta h2 {
      font-size: 2.5rem;
      font-weight: 700;
      color: #1e293b;
      margin-bottom: 1rem;
    }

    .features-cta p {
      font-size: 1.125rem;
      color: #64748b;
      margin-bottom: 2rem;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
    }

    .cta-buttons {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    .btn-primary, .btn-secondary {
      padding: 0.875rem 1.75rem;
      border-radius: 10px;
      font-size: 0.875rem;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.3s ease;
      border: none;
      cursor: pointer;
    }

    .btn-primary {
      background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
      color: white;
      box-shadow: 0 2px 4px rgba(59, 130, 246, 0.2);
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 16px rgba(59, 130, 246, 0.3);
    }

    .btn-secondary {
      background: white;
      color: #475569;
      border: 1px solid #e2e8f0;
    }

    .btn-secondary:hover {
      background: #f8fafc;
      border-color: #cbd5e1;
      transform: translateY(-2px);
    }

    @media (max-width: 768px) {
      .features-container {
        padding: 2rem 1rem;
      }

      .features-header h1 {
        font-size: 2.5rem;
      }

      .features-grid {
        grid-template-columns: 1fr;
      }

      .features-cta {
        padding: 2rem 1rem;
      }

      .features-cta h2 {
        font-size: 2rem;
      }
    }

    @media (max-width: 480px) {
      .features-header h1 {
        font-size: 2rem;
      }

      .subtitle {
        font-size: 1.125rem;
      }

      .feature-card {
        padding: 1.5rem;
      }

      .cta-buttons {
        flex-direction: column;
      }

      .btn-primary, .btn-secondary {
        width: 100%;
      }
    }
  `]
})
export class FeaturesComponent {}
