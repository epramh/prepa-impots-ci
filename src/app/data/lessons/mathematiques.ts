import { chapterSources } from './sources'
import type { StoredLesson } from './types'

const sources = chapterSources(['annexeA', 'raps3eme', 'peT9'])

export const MATHEMATIQUES_LESSONS: StoredLesson[] = [
  {
    subjectId: 'mathematiques',
    chapterId: 'nombres-reels-polynomes',
    objective:
      'Calculer avec les nombres réels, les radicaux, les puissances, les monômes, les polynômes et les fractions rationnelles, conformément au programme de mathématiques de 3ème.',
    sections: [
      {
        title: 'Nombres réels, radicaux et valeur absolue',
        kind: 'pedagogique',
        paragraphs: [
          'L’ensemble des nombres réels, noté ℝ, réunit les nombres rationnels (fractions) et les nombres irrationnels, comme √2 ou π, qui ne s’écrivent pas sous forme de fraction.',
          'Pour deux nombres réels positifs a et b : √(a × b) = √a × √b, et pour b ≠ 0, √(a / b) = √a / √b. En particulier, √(a²) = |a|, la valeur absolue de a.',
          'La valeur absolue |a| d’un nombre réel a est sa distance à zéro : |a| = a si a ≥ 0, et |a| = −a si a < 0. Elle est toujours positive ou nulle, et |a| = |−a|.',
        ],
        bullets: [
          'ℝ contient les rationnels et les irrationnels.',
          '√(a × b) = √a × √b pour a ≥ 0 et b ≥ 0.',
          '√(a²) = |a| ; exemple : √((−5)²) = |−5| = 5.',
          '|a| = a si a ≥ 0 ; |a| = −a si a < 0 ; |a| ≥ 0.',
        ],
      },
      {
        title: 'Intervalles, comparaison et encadrements',
        kind: 'pedagogique',
        paragraphs: [
          'Un intervalle de ℝ représente un ensemble de nombres compris entre deux bornes. On note par exemple [a ; b] pour les nombres entre a et b inclus, et ]a ; b[ pour les nombres strictement entre a et b. On peut calculer l’intersection et la réunion de deux intervalles.',
          'Comparer des nombres réels revient à utiliser les propriétés des inégalités : ajouter un même nombre ou multiplier par un même nombre positif conserve l’ordre ; multiplier par un nombre négatif inverse le sens de l’inégalité.',
          'L’encadrement d’une somme, d’une différence, d’un produit ou d’un quotient consiste à trouver des bornes pour un résultat à partir des bornes connues. Exemple : si 2 ≤ x ≤ 3 et 1 ≤ y ≤ 4, alors 3 ≤ x + y ≤ 7.',
        ],
        bullets: [
          'Intervalles : fermés [a ; b], ouverts ]a ; b[, semi-ouverts.',
          'Intersection et réunion d’intervalles.',
          'Multiplier par un nombre négatif change le sens de l’inégalité.',
          'Encadrement : calculer les bornes d’une somme, d’une différence, d’un produit, d’un quotient.',
        ],
      },
      {
        title: 'Puissances, monômes et polynômes',
        kind: 'pedagogique',
        paragraphs: [
          'Les puissances à exposant entier relatif d’un nombre réel obéissent aux règles : aⁿ × aᵐ = aⁿ⁺ᵐ ; aᵐ / aⁿ = aᵐ⁻ⁿ (a ≠ 0) ; (aᵐ)ⁿ = aᵐⁿ ; (a × b)ⁿ = aⁿ × bⁿ.',
          'Un monôme est un produit d’un coefficient par une ou plusieurs variables élevées à des puissances entières naturelles, par exemple 3x² ou −5xy. Son degré est la somme des exposants des variables ; son coefficient est le nombre qui le multiplie.',
          'Un polynôme est une somme de monômes, par exemple x² − 3x + 2 (degré 2). On additionne ou soustrait les termes semblables ; on multiplie en distribuant chaque terme. Exemple : (x + 2)(x − 3) = x² − 3x + 2x − 6 = x² − x − 6.',
        ],
        bullets: [
          'aⁿ × aᵐ = aⁿ⁺ᵐ ; (aᵐ)ⁿ = aᵐⁿ ; (ab)ⁿ = aⁿ bⁿ.',
          'Monôme : coefficient, variables, degré = somme des exposants.',
          'Polynôme : somme de monômes ; degré = plus haut degré des monômes.',
          '(x + 2)(x − 3) = x² − x − 6.',
        ],
      },
      {
        title: 'Fractions rationnelles',
        kind: 'pedagogique',
        paragraphs: [
          'Une fraction rationnelle est un quotient de deux polynômes P(x) / Q(x), avec Q(x) non nul. Son ensemble de définition est l’ensemble des réels pour lesquels le dénominateur ne s’annule pas.',
          'Pour simplifier une fraction rationnelle, on factorise le numérateur et le dénominateur, puis on divise par les facteurs communs non nuls. Exemple : (x² − 9) / (x − 3) = (x − 3)(x + 3) / (x − 3) = x + 3, pour x ≠ 3. La condition x ≠ 3 doit être précisée.',
        ],
        bullets: [
          'Fraction rationnelle : P(x) / Q(x), avec Q(x) ≠ 0.',
          'Ensemble de définition : valeurs de x qui n’annulent pas le dénominateur.',
          'Simplifier après factorisation, en notant les valeurs interdites.',
        ],
      },
      {
        title: 'Ce qui reste à vérifier',
        kind: 'a_verifier',
        paragraphs: [
          'L’avis de concours (article 8) définit l’épreuve de mathématiques du concours direct : deux problèmes d’Arithmétique ou d’Algèbre en français, durée 2 heures, coefficient 02. L’annexe A (partie D) renvoie aux programmes de mathématiques de la classe de 3ème ; la RAPS 3ème 2024-2025 décrit les contenus retenus ici.',
          'L’annexe A réserve une liste détaillée d’arithmétique (nombres entiers, divisibilité, PGCD, PPCM, nombres premiers, fractions, carré, proportions, nombres proportionnels, intérêts, escompte, partages proportionnels, système métrique) au concours professionnel. Pour le concours direct, l’annexe A renvoie au programme de 3ème : il reste à vérifier auprès de l’administration si ces notions d’arithmétique peuvent aussi apparaître dans les deux problèmes.',
          'Le document PE T9 est un projet d’arrêté pour la classe de T9 : son équivalence avec la classe de 3ème n’est pas établie. Il n’est cité qu’à titre de complément. Aucun sujet officiel passé n’est fourni.',
        ],
      },
    ],
    keyPoints: [
      '√(a × b) = √a × √b pour a, b ≥ 0 ; √(a²) = |a|.',
      'La valeur absolue |a| est toujours positive ou nulle et |a| = |−a|.',
      'Multiplier une inégalité par un nombre négatif en inverse le sens.',
      'aⁿ × aᵐ = aⁿ⁺ᵐ et (aᵐ)ⁿ = aᵐⁿ ; le degré d’un monôme est la somme des exposants.',
      '(x + 2)(x − 3) = x² − x − 6.',
      'Une fraction rationnelle n’est définie que si son dénominateur est non nul.',
    ],
    fiche: [
      'ℝ = rationnels + irrationnels ; √(ab) = √a√b ; √(a²) = |a|.',
      '|a| = a si a ≥ 0, −a si a < 0 ; |a| = |−a|.',
      'Inégalités : × par un négatif → sens inversé ; encadrements de somme, produit, quotient.',
      'Puissances : aⁿ × aᵐ = aⁿ⁺ᵐ ; (aᵐ)ⁿ = aᵐⁿ ; (ab)ⁿ = aⁿbⁿ.',
      'Monôme : coefficient + variables ; degré = somme des exposants.',
      'Polynôme : somme de monômes ; (x + 2)(x − 3) = x² − x − 6.',
      'Fraction rationnelle : ensemble de définition (dénominateur ≠ 0), factoriser puis simplifier.',
      'Épreuve : 2 problèmes d’Arithmétique ou d’Algèbre, 2 h, coefficient 02 (avis, art. 8).',
    ],
    recall: [
      {
        question: 'Que vaut √(a²) pour un nombre réel a ?',
        answer: '√(a²) = |a|, la valeur absolue de a.',
      },
      {
        question: 'Que se passe-t-il quand on multiplie les deux membres d’une inégalité par −2 ?',
        answer: 'Le sens de l’inégalité s’inverse.',
      },
      {
        question: 'Simplifie a⁵ × a³, puis (a²)⁴.',
        answer: 'a⁵ × a³ = a⁸ ; (a²)⁴ = a⁸.',
      },
      {
        question: 'Développe (x + 2)(x − 3).',
        answer: 'x² − x − 6.',
      },
      {
        question: 'Pour quelles valeurs de x la fraction (x² − 9)/(x − 3) est-elle définie ? Que vaut-elle après simplification ?',
        answer: 'Elle est définie pour x ≠ 3 ; elle vaut x + 3.',
      },
    ],
    sources,
  },
  {
    subjectId: 'mathematiques',
    chapterId: 'equations-applications',
    objective:
      'Résoudre équations, inéquations et systèmes du premier degré, étudier les applications affines et linéaires et mettre un problème en équation.',
    sections: [
      {
        title: 'Équations du premier degré',
        kind: 'pedagogique',
        paragraphs: [
          'Une équation du premier degré à une inconnue dans ℝ s’écrit ax + b = cx + d, avec a ≠ c. On regroupe les termes en x dans un membre et les nombres dans l’autre, puis on divise par le coefficient de x.',
          'Exemple : 3x + 5 = 20 donne 3x = 15, donc x = 5. Vérification : 3 × 5 + 5 = 20.',
          'Une équation produit (ax + b)(cx + d) = 0 est vraie si et seulement si ax + b = 0 ou cx + d = 0. Exemple : (x − 2)(x + 3) = 0 donne x = 2 ou x = −3.',
        ],
        bullets: [
          'Regrouper les x d’un côté, les nombres de l’autre, puis diviser par le coefficient.',
          'Toujours vérifier la solution dans l’équation de départ.',
          'Produit nul : (ax + b)(cx + d) = 0 ⇔ ax + b = 0 ou cx + d = 0.',
        ],
      },
      {
        title: 'Inéquations du premier degré',
        kind: 'pedagogique',
        paragraphs: [
          'Une inéquation du premier degré s’écrit ax + b < cx + d (ou avec ≤, >, ≥). On la résout comme une équation, sauf lorsque l’on multiplie ou divise par un nombre négatif : le sens de l’inégalité change alors.',
          'Exemple : 2x − 3 < 7 donne 2x < 10, donc x < 5. L’ensemble des solutions est l’intervalle ]−∞ ; 5[.',
          'Un système d’inéquations du premier degré se résout en cherchant les valeurs qui vérifient toutes les inéquations à la fois. Exemple : x > 1 et x ≤ 4 donne l’intervalle ]1 ; 4].',
        ],
        bullets: [
          'Résoudre comme une équation ; inverser le sens si on multiplie ou divise par un négatif.',
          'Écrire l’ensemble des solutions sous forme d’intervalle.',
          'Système d’inéquations : intersection des solutions de chaque inéquation.',
        ],
      },
      {
        title: 'Systèmes d’équations et d’inéquations dans ℝ × ℝ',
        kind: 'pedagogique',
        paragraphs: [
          'Un système de deux équations du premier degré à deux inconnues s’écrit a x + b y + c = 0 et a′ x + b′ y + c′ = 0. On le résout par substitution (exprimer une inconnue en fonction de l’autre) ou par combinaison (additionner ou soustraire les équations après multiplication).',
          'Exemple : x + y = 5 et x − y = 1 donnent en additionnant 2x = 6, donc x = 3, puis y = 2.',
          'Une inéquation du premier degré dans ℝ × ℝ, comme a x + b y + c < 0, représente une région du plan délimitée par une droite. La résolution graphique consiste à déterminer le demi-plan qui convient en testant un point.',
        ],
        bullets: [
          'Substitution ou combinaison pour un système d’équations.',
          'Résolution graphique : intersection de droites ou demi-plan.',
          'Exemple : x + y = 5 et x − y = 1 → x = 3, y = 2.',
        ],
      },
      {
        title: 'Applications affines et applications linéaires',
        kind: 'pedagogique',
        paragraphs: [
          'Une application affine est une fonction de la forme f(x) = a x + b, où a et b sont des nombres réels. Une application linéaire est le cas particulier où b = 0 : f(x) = a x. Une application linéaire vérifie f(x + y) = f(x) + f(y) et f(k x) = k f(x).',
          'Le sens de variation dépend du signe de a : si a > 0, f est croissante ; si a < 0, elle est décroissante ; si a = 0, elle est constante. La représentation graphique d’une application affine est une droite de coefficient directeur a.',
          'L’application affine peut s’appliquer par intervalle : une même fonction peut changer d’expression selon l’intervalle de x. Exemple : f(x) = x si x ≥ 0 et f(x) = −x si x < 0 (fonction valeur absolue).',
        ],
        bullets: [
          'Affine : f(x) = a x + b ; linéaire : f(x) = a x.',
          'Sens de variation : a > 0 → croissante ; a < 0 → décroissante.',
          'Représentation : droite de coefficient directeur a.',
          'Application linéaire : f(x + y) = f(x) + f(y) et f(k x) = k f(x).',
        ],
      },
      {
        title: 'Mettre un problème en équation',
        kind: 'pedagogique',
        paragraphs: [
          'Un problème se met en équation en cinq étapes : choisir l’inconnue, traduire chaque phrase de l’énoncé par une égalité, résoudre, vérifier le résultat par rapport à l’énoncé, puis rédiger la réponse.',
          'Exemple fictif : un article et un sac coûtent ensemble 5 000 unités. Le sac coûte 1 000 unités de plus que l’article. Si l’article coûte x, alors x + (x + 1 000) = 5 000, donc 2x = 4 000 et x = 2 000. L’article coûte 2 000 unités et le sac 3 000 unités.',
        ],
        bullets: [
          '1. Choisir ce que représente x.',
          '2. Traduire l’énoncé par une égalité.',
          '3. Résoudre l’équation ou le système.',
          '4. Vérifier et répondre par une phrase.',
        ],
      },
      {
        title: 'Ce qui reste à vérifier',
        kind: 'a_verifier',
        paragraphs: [
          'Le programme de 3ème (RAPS 3ème 2024-2025, périodes 2 et 3) fixe les contenus ci-dessus ; l’annexe A (partie D) y renvoie pour le concours direct. L’épreuve officielle est constituée de deux problèmes d’Arithmétique ou d’Algèbre en français (avis, article 8).',
          'Les notions d’arithmétique détaillées (PGCD, PPCM, fractions, intérêts, escompte, partages proportionnels, système métrique) sont listées par l’annexe A pour le concours professionnel. Leur présence éventuelle dans les problèmes du concours direct reste à confirmer auprès de l’administration. Aucun sujet officiel passé n’est fourni.',
        ],
      },
    ],
    keyPoints: [
      'On résout une équation du premier degré en isolant x, puis en divisant par son coefficient.',
      '3x + 5 = 20 donne x = 5 ; (x − 2)(x + 3) = 0 donne x = 2 ou x = −3.',
      'Multiplier ou diviser une inéquation par un nombre négatif en inverse le sens.',
      'Un système se résout par substitution, par combinaison ou graphiquement.',
      'Application affine f(x) = a x + b ; linéaire si b = 0 ; variation selon le signe de a.',
      'Mettre un problème en équation : choisir x, traduire, résoudre, vérifier, rédiger.',
    ],
    fiche: [
      'Équation : ax + b = cx + d → regrouper, simplifier, diviser ; vérifier.',
      'Produit nul : (ax + b)(cx + d) = 0 ⇔ ax + b = 0 ou cx + d = 0.',
      'Inéquation : même méthode ; × ou ÷ par un négatif → sens inversé.',
      'Système : substitution, combinaison, ou graphique (intersection de droites).',
      'Inéquation à deux inconnues : demi-plan délimité par une droite.',
      'Affine f(x) = ax + b ; linéaire f(x) = ax ; a > 0 croissante, a < 0 décroissante.',
      'Problème : 1) choisir x, 2) traduire, 3) résoudre, 4) vérifier, 5) répondre.',
    ],
    recall: [
      {
        question: 'Résous 3x + 5 = 20.',
        answer: '3x = 15, donc x = 5.',
      },
      {
        question: 'Résous l’inéquation 2x − 3 < 7.',
        answer: '2x < 10, donc x < 5 ; l’ensemble des solutions est ]−∞ ; 5[.',
      },
      {
        question: 'Comment résoudre le système x + y = 5 et x − y = 1 ?',
        answer: 'En additionnant les deux équations : 2x = 6, donc x = 3, puis y = 2.',
      },
      {
        question: 'Qu’est-ce qui distingue une application affine d’une application linéaire ?',
        answer: 'L’application affine s’écrit f(x) = a x + b ; l’application linéaire est le cas b = 0, f(x) = a x.',
      },
      {
        question: 'Quelles sont les étapes pour résoudre un problème par une équation ?',
        answer: 'Choisir l’inconnue, traduire l’énoncé, résoudre, vérifier, puis rédiger la réponse.',
      },
    ],
    sources,
  },
  {
    subjectId: 'mathematiques',
    chapterId: 'geometrie',
    objective:
      'Appliquer le théorème de Thalès et la trigonométrie dans le triangle rectangle, utiliser les angles inscrits, les transformations, les vecteurs et la géométrie analytique.',
    sections: [
      {
        title: 'Théorème de Thalès et triangles semblables',
        kind: 'pedagogique',
        paragraphs: [
          'Le théorème de Thalès s’applique dans un triangle lorsqu’une droite est parallèle à l’un des côtés : elle coupe les deux autres côtés en segments proportionnels. Exemple : dans un triangle ABC, si M est sur (AB), N sur (AC) et (MN) est parallèle à (BC), alors AM / AB = AN / AC = MN / BC.',
          'La réciproque permet de démontrer que deux droites sont parallèles lorsque les rapports de longueurs sont égaux et que les points sont dans le même ordre. Le cas général s’applique à deux sécantes coupées par des droites parallèles.',
          'Deux triangles sont semblables lorsqu’ils ont leurs angles deux à deux de même mesure. Leurs côtés homologues sont alors proportionnels. Les cas de similitude permettent de les reconnaître (angles égaux, côtés proportionnels).',
        ],
        bullets: [
          'Thalès : droite parallèle à un côté → rapports de longueurs égaux.',
          'Réciproque : rapports égaux et points dans le même ordre → droites parallèles.',
          'Triangles semblables : angles égaux deux à deux, côtés homologues proportionnels.',
        ],
      },
      {
        title: 'Trigonométrie dans le triangle rectangle',
        kind: 'pedagogique',
        paragraphs: [
          'Dans un triangle rectangle, pour un angle aigu Â : sin Â = côté opposé / hypoténuse ; cos Â = côté adjacent / hypoténuse ; tan Â = côté opposé / côté adjacent.',
          'Propriétés : sin² Â + cos² Â = 1 et tan Â = sin Â / cos Â. Pour deux angles complémentaires, le sinus de l’un est le cosinus de l’autre.',
          'Valeurs à connaître pour les angles particuliers : sin 30° = 1/2, cos 30° = √3/2, tan 30° = √3/3 ; sin 45° = cos 45° = √2/2, tan 45° = 1 ; sin 60° = √3/2, cos 60° = 1/2, tan 60° = √3. La table trigonométrique et ces valeurs servent à calculer des longueurs et des angles dans le triangle rectangle.',
        ],
        bullets: [
          'SOH : sin = opposé / hypoténuse ; CAH : cos = adjacent / hypoténuse ; TOA : tan = opposé / adjacent.',
          'sin² Â + cos² Â = 1 ; tan Â = sin Â / cos Â.',
          'Angles particuliers : 30°, 45°, 60°.',
          'Angles complémentaires : sin(90° − Â) = cos Â.',
        ],
      },
      {
        title: 'Angles inscrits dans un cercle',
        kind: 'pedagogique',
        paragraphs: [
          'Un angle inscrit a son sommet sur le cercle et ses côtés coupent le cercle en deux points ; l’arc intercepté est l’arc situé entre ces deux points. Un angle au centre a son sommet au centre du cercle.',
          'Propriétés : l’angle au centre est le double de l’angle inscrit qui intercepte le même arc ; deux angles inscrits qui interceptent le même arc sont égaux ; un angle inscrit qui intercepte un demi-cercle est un angle droit (90°).',
        ],
        bullets: [
          'Angle au centre = 2 × angle inscrit interceptant le même arc.',
          'Angles inscrits interceptant le même arc : égaux.',
          'Angle inscrit dans un demi-cercle : 90°.',
        ],
      },
      {
        title: 'Symétries, translations et vecteurs',
        kind: 'pedagogique',
        paragraphs: [
          'Les transformations du plan étudiées sont la symétrie orthogonale (réflexion par rapport à une droite), la symétrie centrale (par rapport à un point) et la translation. Elles conservent les longueurs, les angles et les aires. On étudie aussi leur composition : deux symétries orthogonales d’axes parallèles donnent une translation, deux symétries centrales donnent une translation, etc.',
          'Un vecteur est caractérisé par une direction, un sens et une longueur (sa norme). On définit la somme de deux vecteurs (règle du parallélogramme), la relation de Chasles : AB + BC = AC, et la multiplication d’un vecteur par un nombre réel.',
          'Deux vecteurs sont colinéaires lorsqu’ils ont la même direction, c’est-à-dire lorsqu’ils sont multiples l’un de l’autre. Un vecteur directeur d’une droite donne la direction de cette droite.',
        ],
        bullets: [
          'Transformations : symétrie orthogonale, symétrie centrale, translation ; elles conservent longueurs, angles et aires.',
          'Relation de Chasles : AB + BC = AC.',
          'Vecteurs colinéaires : même direction, l’un est multiple de l’autre.',
          'Vecteur directeur : donne la direction d’une droite.',
        ],
      },
      {
        title: 'Géométrie analytique',
        kind: 'pedagogique',
        paragraphs: [
          'Dans un repère orthonormé, un vecteur u a pour composantes (x ; y). Sa norme est ‖u‖ = √(x² + y²). La distance entre deux points A et B est la norme du vecteur AB. Les coordonnées du milieu d’un segment [AB] sont la moyenne des coordonnées de A et de B.',
          'Deux vecteurs u(x ; y) et v(x′ ; y′) sont colinéaires si x y′ − y x′ = 0. Ils sont orthogonaux si x x′ + y y′ = 0.',
          'Une droite non parallèle à l’axe des ordonnées a une équation de la forme y = a x + b, où a est le coefficient directeur. Deux droites y = a x + b et y = a′ x + b′ sont parallèles si a = a′ ; elles sont orthogonales dans un repère orthonormé si a × a′ = −1.',
          'Exemple : la droite passant par A(1 ; 2) et B(3 ; 6) a pour coefficient directeur a = (6 − 2) / (3 − 1) = 2. Comme 2 = 2 × 1 + b, b = 0 : son équation est y = 2x.',
        ],
        bullets: [
          'Norme : ‖u‖ = √(x² + y²) ; distance AB = ‖AB‖.',
          'Colinéarité : x y′ − y x′ = 0 ; orthogonalité : x x′ + y y′ = 0.',
          'Droite : y = a x + b ; parallèles si a = a′ ; orthogonales si a × a′ = −1.',
          'Milieu de [AB] : moyenne des coordonnées de A et B.',
        ],
      },
      {
        title: 'Ce qui reste à vérifier',
        kind: 'a_verifier',
        paragraphs: [
          'Le programme de 3ème (RAPS 3ème 2024-2025, périodes 1 à 3) fixe les contenus de ce chapitre ; l’annexe A (partie D) y renvoie pour le concours direct. L’épreuve officielle porte sur deux problèmes d’Arithmétique ou d’Algèbre en français (avis, article 8) : la place exacte de la géométrie dans ces problèmes n’est pas précisée dans les documents fournis.',
          'Le PE T9 est un projet d’arrêté pour la classe de T9, dont l’équivalence avec la classe de 3ème n’est pas établie : il n’est cité qu’à titre de complément. Les sujets officiels passés ne sont pas fournis.',
        ],
      },
    ],
    keyPoints: [
      'Thalès : une droite parallèle à un côté d’un triangle coupe les autres côtés proportionnellement.',
      'Dans un triangle rectangle : sin = opposé / hypoténuse, cos = adjacent / hypoténuse, tan = opposé / adjacent ; sin² + cos² = 1.',
      'L’angle au centre est le double de l’angle inscrit qui intercepte le même arc ; un angle inscrit dans un demi-cercle est droit.',
      'Les symétries et translations conservent longueurs, angles et aires ; AB + BC = AC.',
      'Colinéarité : x y′ − y x′ = 0 ; orthogonalité : x x′ + y y′ = 0.',
      'Droites y = a x + b : parallèles si a = a′, orthogonales si a × a′ = −1.',
    ],
    fiche: [
      'Thalès : (MN) ∥ (BC) → AM/AB = AN/AC = MN/BC ; réciproque pour prouver le parallélisme.',
      'Triangles semblables : angles égaux, côtés proportionnels.',
      'Trigonométrie : sin = opp/hyp ; cos = adj/hyp ; tan = opp/adj ; sin² + cos² = 1 ; tan = sin/cos.',
      'Angles 30°, 45°, 60° : valeurs à connaître ; table trigonométrique.',
      'Cercle : angle au centre = 2 × angle inscrit ; même arc → angles égaux ; demi-cercle → 90°.',
      'Transformations : symétries orthogonale et centrale, translation ; composition.',
      'Vecteurs : Chasles AB + BC = AC ; colinéaires si x y′ − y x′ = 0 ; orthogonaux si x x′ + y y′ = 0.',
      'Droite y = ax + b : parallèles si a = a′ ; orthogonales si a × a′ = −1.',
    ],
    recall: [
      {
        question: 'Énonce le théorème de Thalès dans un triangle.',
        answer: 'Si une droite est parallèle à un côté d’un triangle, elle coupe les deux autres côtés en segments proportionnels.',
      },
      {
        question: 'Que vaut sin² Â + cos² Â ? Et tan Â ?',
        answer: 'sin² Â + cos² Â = 1 et tan Â = sin Â / cos Â.',
      },
      {
        question: 'Que vaut un angle inscrit qui intercepte un demi-cercle ?',
        answer: '90°, c’est un angle droit.',
      },
      {
        question: 'Quand deux vecteurs u(x ; y) et v(x′ ; y′) sont-ils orthogonaux ?',
        answer: 'Lorsque x x′ + y y′ = 0.',
      },
      {
        question: 'Quelle est l’équation de la droite passant par A(1 ; 2) et B(3 ; 6) ?',
        answer: 'y = 2x, car le coefficient directeur vaut (6 − 2)/(3 − 1) = 2 et b = 0.',
      },
    ],
    sources,
  },
  {
    subjectId: 'mathematiques',
    chapterId: 'statistiques-espace',
    objective:
      'Regrouper des données en classes, lire un histogramme et des effectifs cumulés, calculer volumes et aires d’une pyramide et d’un cône, et utiliser la propriété de réduction.',
    sections: [
      {
        title: 'Statistiques : classes, histogramme et effectifs cumulés',
        kind: 'pedagogique',
        paragraphs: [
          'Quand une série statistique est nombreuse, on regroupe les valeurs en classes d’égale amplitude. Un histogramme représente ces classes par des rectangles dont les aires sont proportionnelles aux effectifs.',
          'L’effectif cumulé d’une classe est la somme des effectifs de cette classe et des classes précédentes. La fréquence est l’effectif de la classe divisé par l’effectif total ; la fréquence cumulée s’obtient de la même façon. Exemple fictif : si les classes [0 ; 5[, [5 ; 10[ et [10 ; 15[ ont pour effectifs 4, 6 et 10, l’effectif cumulé de [5 ; 10[ est 4 + 6 = 10, et l’effectif total est 20.',
          'La lecture graphique permet de résoudre des problèmes simples : repérer une classe, estimer un effectif cumulé, comparer des répartitions.',
        ],
        bullets: [
          'Classes d’égale amplitude ; histogramme : aires proportionnelles aux effectifs.',
          'Effectif cumulé = somme des effectifs jusqu’à la classe.',
          'Fréquence = effectif de la classe ÷ effectif total.',
        ],
      },
      {
        title: 'Pyramide régulière et cône de révolution',
        kind: 'pedagogique',
        paragraphs: [
          'Une pyramide régulière a une base en polygone régulier et des faces latérales triangulaires qui se rejoignent à un sommet ; sa hauteur est la distance du sommet au plan de la base. Un cône de révolution est engendré par la rotation d’un triangle rectangle autour d’un de ses côtés : il a une base circulaire, un sommet et une génératrice.',
          'Le patron d’un solide est la figure plane obtenue en le dépliant. Pour une pyramide, le patron comprend la base et les triangles des faces latérales ; pour un cône, le disque de base et un secteur circulaire.',
          'Volume d’une pyramide ou d’un cône : V = B × h / 3, où B est l’aire de la base et h la hauteur. Aire latérale : A = P × a / 2, où P est le périmètre de la base et a l’apothème (ou la génératrice). Exemple fictif : une pyramide à base carrée de côté 4 cm et de hauteur 6 cm a pour base B = 16 cm² et pour volume V = 16 × 6 / 3 = 32 cm³.',
        ],
        bullets: [
          'Pyramide régulière : base régulière, faces triangulaires, hauteur.',
          'Cône de révolution : base circulaire, sommet, génératrice.',
          'Patron : figure plane obtenue par dépliage.',
          'Volume : V = B × h / 3 ; aire latérale : A = P × a / 2.',
        ],
      },
      {
        title: 'Sections, troncs et propriété de réduction',
        kind: 'pedagogique',
        paragraphs: [
          'La section d’une pyramide ou d’un cône par un plan parallèle au plan de la base est une figure de même nature que la base, réduite. La partie située entre la base et cette section forme un tronc de pyramide ou un tronc de cône.',
          'Propriété de réduction : lorsqu’on multiplie toutes les longueurs par un nombre k, les aires sont multipliées par k² et les volumes par k³. Exemple fictif : une réduction de moitié (k = 1/2) divise les aires par 4 et les volumes par 8.',
          'Cette propriété sert à calculer des volumes et des aires de troncs, en soustrayant le volume ou l’aire de la petite pyramide ou du petit cône à celui du grand.',
        ],
        bullets: [
          'Section par un plan parallèle à la base : figure réduite de la base.',
          'Tronc : partie entre la base et la section.',
          'Longueurs × k → aires × k² → volumes × k³.',
        ],
      },
      {
        title: 'Ce qui reste à vérifier',
        kind: 'a_verifier',
        paragraphs: [
          'Le programme de 3ème (RAPS 3ème 2024-2025, périodes 4 et 5) fixe les contenus de ce chapitre ; l’annexe A (partie D) y renvoie pour le concours direct. L’épreuve officielle porte sur deux problèmes d’Arithmétique ou d’Algèbre en français (avis, article 8) : la place exacte des statistiques et de la géométrie dans l’espace n’est pas précisée dans les documents fournis.',
          'Le PE T9 est un projet d’arrêté pour la classe de T9, dont l’équivalence avec la classe de 3ème n’est pas établie : il n’est cité qu’à titre de complément. Aucun sujet officiel passé n’est fourni.',
        ],
      },
    ],
    keyPoints: [
      'Un histogramme regroupe les valeurs en classes d’égale amplitude ; les aires sont proportionnelles aux effectifs.',
      'L’effectif cumulé est la somme des effectifs jusqu’à la classe considérée.',
      'Volume d’une pyramide ou d’un cône : V = B × h / 3 ; aire latérale : A = P × a / 2.',
      'La section par un plan parallèle à la base donne une figure réduite de la base.',
      'Si les longueurs sont multipliées par k, les aires le sont par k² et les volumes par k³.',
    ],
    fiche: [
      'Classes d’égale amplitude ; histogramme : aires ∝ effectifs.',
      'Effectif cumulé = somme des effectifs ; fréquence = effectif ÷ total.',
      'Pyramide : base régulière, hauteur, faces triangulaires ; cône : base circulaire, génératrice.',
      'Patron : dépliage du solide (base + faces latérales ou disque + secteur).',
      'V = B × h / 3 ; A latérale = P × a / 2.',
      'Section parallèle à la base → figure réduite ; tronc de pyramide ou de cône.',
      'Longueurs × k → aires × k² → volumes × k³.',
      'Exemple fictif : pyramide, base carrée côté 4 cm, h = 6 cm → V = 32 cm³.',
    ],
    recall: [
      {
        question: 'Quel est le volume d’une pyramide à base carrée de côté 4 cm et de hauteur 6 cm ?',
        answer: 'B = 16 cm², donc V = 16 × 6 / 3 = 32 cm³.',
      },
      {
        question: 'Qu’est-ce qu’un effectif cumulé ?',
        answer: 'La somme des effectifs de la classe et des classes précédentes.',
      },
      {
        question: 'Si les longueurs d’un solide sont multipliées par 3, que deviennent les aires et les volumes ?',
        answer: 'Les aires sont multipliées par 3² = 9 et les volumes par 3³ = 27.',
      },
      {
        question: 'Quelle figure obtient-on en coupant un cône par un plan parallèle à sa base ?',
        answer: 'Un disque réduit, qui forme la section ; le bas du cône est un tronc de cône.',
      },
      {
        question: 'Que représente l’aire d’un rectangle dans un histogramme ?',
        answer: 'Elle est proportionnelle à l’effectif de la classe.',
      },
    ],
    sources,
  },
]
