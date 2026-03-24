# TikTok Downloader - Application Web Moderne

Une application web élégante et moderne pour télécharger des vidéos TikTok en HD 1080p et Ultra HD 2K sans filigrane.

## 🚀 Fonctionnalités

### ✨ Caractéristiques principales
- **Téléchargement HD 1080p** - Gratuit et accessible à tous
- **Ultra HD 2K** - Qualité premium (connexion requise)
- **Sans filigrane** - Vidéos propres et professionnelles
- **Interface moderne** - Design Apple-like avec effets glassmorphism
- **Responsive** - Optimisé pour mobile et desktop
- **Authentification Google** - Sécurisée et gratuite

### 🎨 Design et UX
- **Style "Apple-like"** - Élégant et minimaliste
- **Glassmorphism** - Effets de verre modernes
- **Animations fluides** - Framer Motion pour des transitions parfaites
- **Champ magnétique** - Input interactif avec effets visuels
- **Bento Grid** - Mise en page moderne et organisée

## 🛠️ Stack Technique

### Frontend
- **Next.js 15** avec TypeScript
- **Tailwind CSS** pour le styling
- **Framer Motion** pour les animations
- **Lucide React** pour les icônes
- **NextAuth.js** pour l'authentification

### Backend
- **API Routes Next.js** - Backend serverless
- **Google OAuth** - Authentification sécurisée
- **TypeScript** - Consistance frontend/backend

## 🌐 Déploiement Gratuit sur Vercel

### Étape 1: Préparer le déploiement

1. **Créer un compte sur [Vercel](https://vercel.com)**
2. **Connecter votre repository GitHub**
3. **Installer Vercel CLI** (optionnel):
   ```bash
   npm i -g vercel
   ```

### Étape 2: Configurer Google OAuth

1. **Aller sur [Google Cloud Console](https://console.cloud.google.com/)**
2. **Créer un nouveau projet** ou utiliser un existant
3. **Activer l'API Google+** dans "APIs & Services"
4. **Créer des identifiants OAuth 2.0**:
   - Type d'application: "Application web"
   - URLs de redirection autorisées:
     - `https://votre-domaine.vercel.app/api/auth/callback/google`

### Étape 3: Configurer les variables d'environnement sur Vercel

Dans votre dashboard Vercel, ajoutez ces variables:

```env
NEXTAUTH_URL=https://votre-domaine.vercel.app
NEXTAUTH_SECRET=votre_secret_aleatoire
GOOGLE_CLIENT_ID=votre_google_client_id
GOOGLE_CLIENT_SECRET=votre_google_client_secret
```

**Pour générer un NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### Étape 4: Déployer

#### Option A: Via Vercel CLI
```bash
vercel --prod
```

#### Option B: Via l'interface web Vercel
1. Push votre code sur GitHub
2. Importez le repository dans Vercel
3. Configurez les variables d'environnement
4. Cliquez sur "Deploy"

## 📱 Utilisation

### Flow utilisateur

1. **Visiter l'application** - `https://votre-domaine.vercel.app`
2. **Coller le lien TikTok** - Dans le champ magnétique
3. **Analyse automatique** - Extraction des métadonnées
4. **Choix de la qualité**:
   - **HD 1080p** - Accès immédiat et gratuit
   - **Ultra HD 2K** - Connexion Google requise (gratuite)
5. **Téléchargement** - Lien direct vers la vidéo

### Qualités disponibles

| Qualité | Résolution | Accès | Filigrane |
|---------|------------|-------|-----------|
| HD | 1080x1920 | Gratuit | ❌ |
| Ultra HD | 2560x1440 | Connexion requise | ❌ |

## 🔧 Configuration Locale

### Installation
```bash
git clone <repository-url>
cd tiktok-downloader
npm install
```

### Variables d'environnement locales
Créer `.env.local`:
```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=votre_secret_aleatoire
GOOGLE_CLIENT_ID=votre_google_client_id
GOOGLE_CLIENT_SECRET=votre_google_client_secret
```

### Démarrage
```bash
npm run dev
```

## 🎯 Architecture

### Structure des fichiers
```
src/
├── app/                    # App Router Next.js
│   ├── api/auth/           # API routes NextAuth
│   ├── auth/signin/        # Page de connexion
│   ├── globals.css         # Styles globaux
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   └── providers.tsx       # Provider NextAuth
├── components/            # Composants React
│   ├── HeroSection.tsx    # Section principale
│   ├── VideoPreview.tsx  # Prévisualisation vidéo
│   └── AuthModal.tsx      # Modal d'authentification
├── lib/                   # Utilitaires
│   └── auth.tsx          # Hook d'authentification
└── types/                 # Types TypeScript
    └── next-auth.d.ts     # Types NextAuth
```

## 🔒 Sécurité

- **Tokens JWT** pour l'authentification
- **Liens signés** pour les téléchargements
- **Validation d'URL** pour éviter les abus
- **HTTPS obligatoire** en production
- **Variables d'environnement** sécurisées

## 🌟 Fonctionnalités Premium Gratuites

### Pourquoi l'authentification Google ?
- **Ultra HD 2K** - Qualité supérieure
- **Sans filigrane** - Vidéos propres
- **Accès illimité** - Pas de restrictions
- **Support prioritaire** - Aide rapide

### Avantages de Vercel (Gratuit)
- **HTTPS automatique** - Certificat SSL inclus
- **CDN mondial** - Rapidité partout
- **Domaine personnalisé** - Gratuit
- **Analytics** - Statistiques détaillées
- **Déploiement automatique** - À chaque push

## 🆘 Support

Pour toute question:
1. **Vérifier la documentation** Vercel
2. **Consulter les logs** de déploiement
3. **Tester en local** avant le déploiement
4. **Vérifier les variables** d'environnement

---

**Développé avec ❤️ - Déployé gratuitement sur Vercel**
