## Problème

Quand le Mode Privé est **activé et verrouillé**, on peut quand même modifier la liste des sections masquées et sauvegarder sans jamais retaper le PIN. Un tiers qui ouvre le dashboard peut donc tout dé-masquer en décochant les cases.

## Correctif

Exiger le PIN pour **toute modification** de la config quand le Mode Privé est verrouillé (sections masquées ou changement de PIN). Le PIN reste optionnel si l'utilisateur a déjà déverrouillé sa session sur ce navigateur.

### 1. Frontend — `src/components/dashboard/PrivateModeDialogs.tsx`
- Quand `isConfigured && isLocked` (à récupérer via `usePrivateMode`), ajouter un champ **"PIN actuel"** obligatoire en haut du dialog de configuration.
- Au clic sur "Enregistrer" : vérifier le PIN côté serveur via `unlock(pin)` (qui retourne `ok: true/false`) **avant** d'appeler `configure(...)`. Si KO → toast d'erreur, pas de sauvegarde. Conserver le throttle anti brute-force déjà en place (5 essais / 60 s).
- Si déjà déverrouillé (`!isLocked`), comportement actuel conservé (pas de PIN requis).
- Idem pour le bloc "Désactiver complètement" : déjà OK, il demande le PIN.

### 2. Backend — `supabase/functions/private-mode-set-pin/index.ts`
Défense en profondeur côté serveur (pour qu'un appel direct à la fonction ne contourne pas la vérification UI) :
- Si une ligne `private_mode_settings` existe déjà ET que le body ne fournit pas un nouveau `pin` valide, exiger un champ `current_pin` et le comparer au hash existant avec `bcrypt.compare`. En cas d'échec → 401.
- Si `pin` (nouveau) est fourni, exiger aussi `current_pin` valide pour empêcher l'écrasement du PIN sans connaître l'ancien.
- Premier setup (pas de ligne existante) : pas de `current_pin` requis (comportement actuel).

### 3. Frontend hook — `src/hooks/usePrivateMode.tsx`
- Étendre `configure(...)` pour accepter un `currentPin?: string` et le transmettre au body de l'edge function.

## Ce qui ne change pas
- L'UX de première configuration (création du PIN).
- Le déverrouillage standard via badge "Mode Privé" dans le header.
- Les politiques RLS et le stockage du hash.
