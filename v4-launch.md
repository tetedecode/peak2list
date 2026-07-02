# V4 Launch Checklist — 1ᵉʳ juin 2026 00:00 (Europe/Paris)

> Bascule frontend automatique via `V4_LAUNCH_DATE` dans `src/pages/Index.tsx`.
> Auto-reload programmé pour tout user déjà sur la legacy < 24h avant H.

---

## 🕘 J-1 (31 mai 22h00 → 23h30)

### Frontend
- [ ] **Republish** depuis Lovable Editor (assure que le dernier code prod inclut SEO V4 + auto-reload + extension v1.2.15).
- [ ] Tester `/` en navigation privée → countdown OK.
- [ ] Tester `/` en admin → V4 visible (preview).
- [ ] Vérifier sur Chrome / Safari / Firefox + mobile iOS Safari + Android Chrome.

### Stripe (prod)
- [ ] 4 produits actifs : Starter, Pro, Premium, Business (le plan Découverte est gratuit, pas de produit Stripe).
- [ ] Prix corrects (mensuel + annuel le cas échéant).
- [ ] Webhook `stripe-webhooks` reçoit bien `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.payment_succeeded`.
- [ ] Test paiement réel avec carte de test → crédits crédités + plan synchro `organizations.subscription_plan`.

### Emails transactionnels (Resend)
- [ ] Test signup → email verification reçu (domaine `notify.peak2list.com`).
- [ ] Test upgrade Stripe → email "merci pour ton abonnement".
- [ ] Test pack crédits → email confirmation pack.
- [ ] Templates branding OK (logo, couleur or).

### Quotas serveur (enforcement backend)
- [ ] `add-shein-product-from-extension` rejette si `maxSheinProducts` atteint.
- [ ] `vinted-account-link` rejette si `maxVintedAccounts` atteint.
- [ ] `generate-avatar` rejette si `maxAvatars` atteint.
- [ ] `vinted-power-generate` consomme bien les crédits (FIFO abonnement → pack).

### Contenu / Marketing
- [ ] Vidéos Discord indexées par catégorie (Pilote Auto, Compta, Productivité…).
- [ ] Modal Discord one-shot prêt à se déclencher (cf. SQL ci-dessous).
- [ ] Sitemap.xml à jour (rescan SEO Lovable).

---

## 🕚 J-1 (31 mai 23:59:55) — SQL one-shot manuel

> Exécuter dans le SQL editor Supabase **juste avant** minuit (les `UPDATE` sur ~milliers de profils prennent < 5 s).

```sql
-- 1. Active V4 dashboard pour tous les users existants
UPDATE public.profiles SET is_v4_enabled = true WHERE is_v4_enabled = false;

-- 2. Déclenche le modal Discord one-shot pour TOUS au prochain login
UPDATE public.profiles SET discord_modal_seen = false WHERE discord_modal_seen = true;

-- 3. Nouveau default = V4 pour les signups post-launch
ALTER TABLE public.profiles ALTER COLUMN is_v4_enabled SET DEFAULT true;
```

> Tu peux faire pareil 30 min avant pour tester si tu veux. Le frontend bascule
> tout seul à 00:00:01 grâce à `Index.tsx`.

---

## 🚀 Jour J (1ᵉʳ juin) — Monitoring post-launch

### Outils déjà en place
- **Supabase Edge Function logs** : `supabase--edge_function_logs` ou via le panneau Cloud Lovable.
- **Tracking AI / erreurs** : table `api_usage_logs` (RPC `admin_api_usage_summary`).
  → Visible dans `AdminPanel` → widget `ApiCostsWidget`.
- **GTM** : tag `GTM-TBQL2VRK` actif sur `index.html`. Configure tes events GA4 dans GTM.

### À surveiller activement le 1ᵉʳ juin
- [ ] Taux d'erreur `vinted-push-create`, `add-shein-product-from-extension`, `vinted-power-generate`, `stripe-webhooks`.
  → Si > 5% sur 1h → investiguer immédiatement.
- [ ] Nb signups jour J vs J-7 (Stripe + `profiles.created_at`).
- [ ] Nb upgrades (`organizations.subscription_plan != 'free'` créés J).
- [ ] Charge DB (`supabase--db_health`).

### À compléter (non bloquant launch)
- [ ] Alerte automatique > 5 % erreurs : pas en place, créer un cron `monitor-edge-errors` qui poll `api_usage_logs` toutes les heures et envoie un email Resend si seuil dépassé.
- [ ] Dashboard admin "Live Launch" : compteur signups / upgrades / erreurs sur 24h (à dev si besoin).

### Chrome Web Store
- [ ] Si extension publiée : push v1.2.15 sur le store + délai validation (1-3 jours).
- [ ] Sinon : utilisateurs téléchargent le `.zip` depuis `/dashboard/extension/install` (déjà à jour avec v1.2.15).

---

## 🧯 Plan B (rollback)

Si la V4 casse en prod :
1. Dans `src/pages/Index.tsx` → change `V4_LAUNCH_DATE` à une date future et republish.
2. Run : `UPDATE public.profiles SET is_v4_enabled = false;` pour ramener le dashboard legacy.
3. (Pas besoin de revert Stripe / DB / quotas — c'est juste l'UI qui bascule.)
