# Prépa Impôts CI — application de préparation au concours

Espace personnel de préparation au concours direct externe d’**Agent des impôts à Madagascar, option CI (Contributions indirectes)**.
Application web en français : tableau de bord, quatre matières, examens blancs, suivi et, plus tard, actualités et atlas économique.

## État actuel : étape 5 terminée (actualités), documents officiels intégrés

- Navigation latérale (ordinateur) et tiroir (mobile), thème clair et sombre.
- Tableau de bord : progression globale et par matière, chapitres restant à étudier, erreurs aux QCM, prochaines révisions, bouton « Continuer mes révisions », accès aux examens blancs.
- Les quatre matières et leurs **13 chapitres**, alignés sur le programme limitatif (annexe A) et, pour les mathématiques et la géographie, sur la répartition annuelle de la classe de 3ème (RAPS 2024-2025).
- Pages de chapitre : leçon (sections pédagogiques et points à vérifier), notions essentielles, fiche de révision, questions de rappel actif (réponse masquée puis affichée) et sources. Bouton « Marquer ce chapitre comme étudié ».
- **QCM par matière** (`/matieres/:subjectId/qcm`, 45 questions au total) : mode entraînement (correction immédiate après chaque question) et mode chronométré (1 minute par question, durée indicative pédagogique), avec correction expliquée. Chaque tentative est enregistrée avec les réponses choisies.
- **À revoir** : erreurs des QCM affichées avec la réponse choisie, la bonne réponse et l’explication ; révision espacée (la question revient après 1, 3, 7 puis 16 jours quand on répond juste) ; bouton « Réviser » par matière pour refaire les seules questions à revoir.
- **Examens blancs** (`/examens-blancs`, `/examens-blancs/:subjectId`) : une épreuve chronométrée par matière, qui réutilise le moteur QCM avec la durée officielle (3 h pour l’ordre général, 2 h pour les trois autres épreuves) et le coefficient 02. La note sur 20 est calculée au prorata des bonnes réponses du QCM ; les points valent note × coefficient. Une note inférieure à 07/20 est signalée éliminatoire. La page Examens blancs calcule aussi une simulation globale sur 160 points avec le dernier examen blanc de chaque matière et applique la règle d’admission (au moins 96/160).
- Durées et coefficients officiels affichés : Ordre général 3 h (coef. 02), Économie 2 h (coef. 02), Géographie 2 h (coef. 02), Mathématiques 2 h (coef. 02). Règles d’admission reprises de l’avis (note inférieure à 07/20 éliminatoire ; admission à partir de 96/160 points après coefficients).
- **Actualités à réviser** (`/actualites`) : saisie manuelle (titre, source, date, lien, thème, résumé original, question de révision), classement par thème et recherche, repérage des doublons, suivi « à réviser / révisée », modification et suppression. Les actualités sont stockées dans le navigateur (`localStorage`).
- **Sélection multiple dans les flux RSS** : chaque article d’un flux a une case à cocher ; on peut en sélectionner plusieurs et les enregistrer en une fois dans « À réviser ». Les articles qui semblent toucher le programme (ordre général, économie, géographie, mathématiques) sont surlignés et marqués par matière. Ce repérage est une simple correspondance de mots-clés, sans IA : c’est une suggestion à vérifier. Un filtre permet d’afficher seulement les articles repérés. Les thèmes proposés à l’enregistrement sont déduits des matières repérées (« autre » sinon).
- **Connecteurs RSS dans le Worker** (`/api/news/sources`, `/api/news/feed/:sourceId`) : 7 flux RSS publics vérifiés le 22 décembre 2026 (Midi Madagasikara, L’Express de Madagascar, Madagascar-Tribune.com, 2424.mg, RFI — Madagascar, France 24 — Afrique, Africanews). Le Worker n’accepte que sa liste blanche, ne fait aucun scraping, renvoie titre, date, court extrait et lien d’origine, et met la réponse en cache 10 minutes. Aucune clé n’est exposée dans le navigateur. Les sources sans flux vérifié (TV5MONDE, INSTAT, Banque centrale, MEF, DGI, Douanes, Banque mondiale, FMI) restent en saisie manuelle et aucune API d’actualités publique n’est branchée pour l’instant.
- Page « Économie Atlas » : état réel du module, sans fausse fonctionnalité.
- Progression stockée dans le navigateur (`localStorage`), sans compte.

## Documents officiels intégrés (fournis le 21 décembre 2026)

| Document | Contenu utilisé | Limite |
| --- | --- | --- |
| **Annexe A** — arrêté n° 29648/2026 du 10 septembre 2026 | Programme limitatif des épreuves du concours direct et professionnel d’admission à l’emploi d’agents des impôts : organisation politique, administrative et judiciaire ; organisation financière ; notions d’économie politique ; mathématiques (programme de 3ème) ; géographie économique (programme de 3ème). | Le programme nomme les thèmes sans les détailler. |
| **Avis de concours, article 8** | Épreuves du concours direct, option Contributions indirectes : intitulés, dates (21 au 24 décembre 2026), durées, coefficients et règles d’admission. | Extrait fourni : page 4 sur 7 seulement. Les autres pages (conditions d’accès, dossier) ne sont pas fournies. |
| **RAPS 3ème 2024-2025** | Répartition annuelle du programme de la classe de 3ème (mathématiques et géographie) : thèmes et contenus retenus pour les chapitres. | Répartition annuelle, pas le programme complet ; aucune statistique. |
| **PE T9** (projet d’arrêté) | Programme d’études T9, cité comme complément dans les sources. | Projet d’arrêté ; l’équivalence T9 / 3ème n’est pas établie, il ne sert pas de référence. |

**Reste à vérifier dans les sources officielles.** Les textes et données de détail ne sont pas fournis : Constitution en vigueur, textes sur les collectivités territoriales et l’organisation judiciaire, Code des impôts et loi de finances, publications datées de l’INSTAT. Les sections qui en dépendent portent le badge ambre « À vérifier dans les sources officielles » ; aucun taux, chiffre ou article malgache n’est inventé.

Les données de référence sont dans `src/app/data/curriculum.ts` : chaque chapitre porte un statut `verifie` (intitulé et périmètre fixés par un document officiel fourni) ou `a_verifier`. Les règles d’admission et les dates sont dans `EXAM_RULES`.

## Lancer le projet

```sh
bun install
bun run dev        # http://localhost:5173
bun run typecheck  # vérification TypeScript
bun run build      # dist/client (fichiers statiques) + Worker
bun run preview    # prévisualiser le build
```

## Déploiement en ligne

Le site est publié sur Freebuff Sites (Cloudflare) : https://prepa-impots-ci-t1q7ho.freebuff.site

- Production : https://prepa-impots-ci-t1q7ho.freebuff.site
- Preview : https://prepa-impots-ci-t1q7ho-preview.freebuff.site
- Identifiant du site enregistré dans `site.json` ; configuration d’envoi dans `deploy.json`.

Pour republier après une modification : `bun run build`, puis déployer le contenu de `dist/` (entrée `dist/study/index.js`, fichiers `dist/client`). Aucun secret n’est nécessaire. La progression et les actualités restent dans le navigateur de chaque visiteur.

Le front est en React 19 + TypeScript + Vite + Tailwind 4 + React Router.
`src/worker/index.ts` est un Worker Hono : il sert les fichiers, `/api/health` et les connecteurs RSS autorisés des actualités (`/api/news/sources`, `/api/news/feed/:sourceId`). La liste blanche des sources est partagée dans `src/shared/newsSources.ts` ; le lecteur RSS/Atom est dans `src/worker/rss.ts`. Aucune adresse n’est fournie par le navigateur et aucune clé n’est utilisée. Pour ajouter plus tard une API autorisée avec clé, déclarer la source dans le registre, lire la clé depuis `Env` (secret du Worker), ne jamais l’envoyer au navigateur.

## Où se trouve quoi

- `src/app/data/curriculum.ts` — matières, chapitres, durées, coefficients, dates d’épreuves, statuts de vérification, `EXAM_RULES`.
- `src/app/data/lessons/` — cours et fiches : `types.ts` (types et libellés), `sources.ts` (documents officiels fournis et portails officiels), un fichier par matière (`ordreGeneral.ts`, `economie.ts`, `geographie.ts`, `mathematiques.ts`), `index.ts` (`LESSONS`, `findLesson`).
- `src/app/data/brand.ts` — nom de l’application.
- `src/app/data/quizzes.ts` — recueil de 45 questions QCM (identifiant, matière, chapitre, choix, bonne réponse, explication, nature `officiel` ou `pedagogique`).
- `src/app/lib/progress.ts` — progression (chapitres étudiés, tentatives de QCM avec mode, réponses et durée) dans `localStorage` : `useProgress`, `markChapterStudied`, `recordAttempt`, `resetProgress`.
- `src/app/lib/review.ts` — révision espacée calculée depuis les tentatives : `buildReviewQueue`, intervalles `REVIEW_INTERVALS_DAYS`.
- `src/app/lib/exam.ts` — calculs des examens blancs : note sur 20, points avec coefficient, élimination (< 07/20), simulation globale et règle d’admission (96/160).
- `src/app/components/QuizRunner.tsx` — moteur de QCM réutilisé pour les QCM (entraînement, chronométré) et pour les examens blancs (durée officielle) : correction expliquée, enregistrement de la tentative.
- `src/app/lib/news.ts` — actualités enregistrées dans `localStorage` (`useNews`, `addNews`, `updateNews`, `deleteNews`, `setNewsStudied`), détection des doublons (`findDuplicate`, `normalizeUrl`, `normalizeTitle`) et appels aux connecteurs du Worker (`fetchNewsSources`, `fetchNewsFeed`).
- `src/shared/newsSources.ts` — registre des sources : 7 flux RSS actifs vérifiés le 22 décembre 2026, sources sans connecteur vérifié en saisie manuelle.
- `src/worker/rss.ts` — lecture RSS 2.0 / Atom : titre, lien, date, court extrait en texte clair (240 caractères), catégories.
- `src/app/lib/theme.ts` — thème clair / sombre.
- `src/app/components/Shell.tsx` — navigation (barre latérale + tiroir mobile).
- `src/app/components/ui.tsx` — composants de base (bouton, carte, badge, barre de progression, dialogue, notifications).
- `src/app/components/Notice.tsx` — encadré « à vérifier ».
- `src/app/pages/` — une page par route : `Dashboard`, `Subject`, `Chapter`, `Quiz`, `Exams`, `ExamSession`, `Review`, `News`, `Atlas`, `Settings`.
- `src/app/App.tsx` — routes.

## Routes

| Route | Page |
| --- | --- |
| `/` | Tableau de bord |
| `/matieres/:subjectId` | Détail d’une matière |
| `/matieres/:subjectId/qcm` | QCM de la matière (`?mode=entrainement`, `?mode=chronometre`, `?revision=1`) |
| `/matieres/:subjectId/:chapterId` | Chapitre |
| `/examens-blancs` | Examens blancs (règles, épreuves, simulation globale) |
| `/examens-blancs/:subjectId` | Examen blanc chronométré d’une matière (briefing puis épreuve) |
| `/a-revoir` | À revoir |
| `/actualites` | Actualités à réviser |
| `/atlas` | Madagascar Économie Atlas |
| `/reglages` | Réglages |

## Continuer le développement

- **Étape 2 — cours et fiches (faite)** : pour ajouter ou corriger un cours, modifier le fichier de la matière dans `src/app/data/lessons/`. Les sources se déclarent dans `sources.ts` : un document fourni porte `provided: true` (badge « Fourni ») ; un portail officiel porte une `url` contrôlée. Ne pas inventer d’URL ni de référence.
- **Validation des détails** : quand la Constitution, les textes sur les collectivités, le Code des impôts ou les statistiques de l’INSTAT seront disponibles, remplacer les sections `a_verifier` par une explication `pedagogique` sourcée et citer le texte précis. Les chapitres déjà `verifie` le restent tant que leur périmètre officiel ne change pas.
- **Étape 3 — QCM (faite)** : pour ajouter une question, l’inscrire dans `src/app/data/quizzes.ts` avec un identifiant unique, la matière, le chapitre, les choix, `correctIndex`, l’explication et `basis` (`officiel` seulement si la réponse vient d’un document officiel fourni). Ne pas inventer de chiffre ni de règle.
- **Étape 4 — examens blancs (faite)** : `ExamSession` affiche le briefing puis lance `QuizRunner` en mode `examen` avec `subject.durationMinutes` comme durée officielle. Les calculs sont dans `src/app/lib/exam.ts` et lisent `EXAM_RULES` (`curriculum.ts`) et `subject.coefficient`. Pour changer une règle, modifier `EXAM_RULES` et `exam.ts` ensemble, uniquement depuis l’avis de concours.
- **Étape 5 — actualités (faite)** : la page `News.tsx` gère la saisie manuelle et la révision ; le Worker lit les flux RSS de `src/shared/newsSources.ts`. Pour activer une source, vérifier d’abord qu’un flux RSS ou une API publique autorisé existe, puis renseigner son adresse dans le registre (Worker uniquement pour `feedUrl`). Ne jamais contourner un blocage ni recopier un article en entier. Les clés éventuelles vont dans les secrets du Worker, jamais dans le navigateur.
- **Atlas** : page `Atlas.tsx` à remplacer par la carte Leaflet, les couches GeoJSON et les fiches territoriales.

Quand le stockage local ne suffira plus, remplacer l’intérieur de `src/app/lib/progress.ts` par des appels au Worker (D1 ou autre base) : les pages n’ont pas à changer.
