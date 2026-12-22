// Recueil de questions QCM, rédigées à partir des cours de l’application
// (`src/app/data/lessons/`) et des documents officiels fournis (annexe A, avis de
// concours, RAPS 3ème 2024-2025).
//
// - `basis: 'officiel'` : la réponse reprend directement un document officiel fourni
//   (règles de l’avis de concours, thèmes de l’annexe A ou de la RAPS) ;
// - `basis: 'pedagogique'` (valeur par défaut) : explication pédagogique rédigée pour
//   l’application. Aucun chiffre, taux ou article malgache n’est inventé.

export type QuizBasis = 'officiel' | 'pedagogique'

export const QUIZ_BASIS_LABEL: Record<QuizBasis, string> = {
  officiel: 'D’après un document officiel fourni (avis de concours ou annexe A)',
  pedagogique: 'Explication pédagogique rédigée pour l’application',
}

export interface QuizQuestion {
  id: string
  subjectId: string
  chapterId: string
  prompt: string
  choices: string[]
  /** Index de la bonne réponse dans `choices`. */
  correctIndex: number
  explanation: string
  basis?: QuizBasis
}

type QuestionInput = Omit<QuizQuestion, 'subjectId' | 'chapterId'>

function subjectQuestions(subjectId: string, chapters: { chapterId: string; questions: QuestionInput[] }[]): QuizQuestion[] {
  return chapters.flatMap(({ chapterId, questions }) => questions.map((question) => ({ ...question, subjectId, chapterId })))
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  ...subjectQuestions('ordre-general', [
    {
      chapterId: 'composition',
      questions: [
        {
          id: 'og-01',
          prompt: 'Quelle est la durée et le coefficient de l’épreuve d’Ordre général ?',
          choices: ['2 heures, coefficient 02', '3 heures, coefficient 02', '3 heures, coefficient 01', '2 heures, coefficient 01'],
          correctIndex: 1,
          explanation:
            'L’avis de concours (article 8, concours direct, Contributions indirectes) fixe l’épreuve d’Ordre général à 3 heures, avec le coefficient 02.',
          basis: 'officiel',
        },
        {
          id: 'og-02',
          prompt: 'Dans quelle langue la composition d’Ordre général peut-elle être rédigée ?',
          choices: ['En français uniquement', 'En malagasy uniquement', 'En malagasy ou en français, au choix', 'En anglais ou en français, au choix'],
          correctIndex: 2,
          explanation: 'L’avis de concours prévoit une composition en malagasy ou en français : le candidat choisit la langue de sa composition.',
          basis: 'officiel',
        },
        {
          id: 'og-03',
          prompt: 'Quelle note obtenue à l’une des épreuves est éliminatoire ?',
          choices: ['Une note inférieure à 05/20', 'Une note inférieure à 07/20', 'Une note inférieure à 08/20', 'Une note inférieure à 10/20'],
          correctIndex: 1,
          explanation: 'L’avis de concours précise que toute note inférieure à 07 sur 20 à l’une des épreuves est éliminatoire.',
          basis: 'officiel',
        },
        {
          id: 'og-04',
          prompt: 'Quelles sont les trois grandes parties d’une composition ?',
          choices: [
            'Le résumé, le commentaire et la conclusion',
            'L’introduction, le développement et la conclusion',
            'L’accroche, les exemples et la synthèse',
            'Le plan, le brouillon et la relecture',
          ],
          correctIndex: 1,
          explanation: 'Une composition comprend une introduction, un développement en deux ou trois parties, puis une conclusion.',
        },
        {
          id: 'og-05',
          prompt: 'Que doit contenir l’introduction d’une composition ?',
          choices: [
            'Uniquement la conclusion du devoir',
            'L’annonce du plan, sans contexte',
            'Une accroche, le contexte, la problématique et l’annonce du plan',
            'La liste des sources et la bibliographie',
          ],
          correctIndex: 2,
          explanation: 'L’introduction amène le sujet, le pose clairement et annonce le plan : accroche, contexte, problématique, annonce du plan.',
        },
      ],
    },
  ]),

  ...subjectQuestions('economie', [
    {
      chapterId: 'notions-economie',
      questions: [
        {
          id: 'eco-01',
          prompt: 'Quel est l’objet de l’économie politique ?',
          choices: [
            'Étudier les règles du droit constitutionnel',
            'Étudier la production, la répartition et l’usage des ressources rares',
            'Étudier uniquement les marchés financiers',
            'Étudier la géographie des régions naturelles',
          ],
          correctIndex: 1,
          explanation:
            'L’économie politique étudie comment les sociétés produisent, répartissent et utilisent des ressources rares pour satisfaire des besoins.',
        },
        {
          id: 'eco-02',
          prompt: 'Qu’est-ce que le prix d’équilibre sur un marché ?',
          choices: [
            'Le prix fixé par le Gouvernement',
            'Le prix auquel la quantité offerte est égale à la quantité demandée',
            'Le prix le plus élevé du marché',
            'Le prix auquel la demande est nulle',
          ],
          correctIndex: 1,
          explanation: 'À l’équilibre du marché, la quantité offerte est égale à la quantité demandée : c’est le prix d’équilibre.',
        },
        {
          id: 'eco-03',
          prompt: 'Quelle est la différence entre libéralisme et dirigisme ?',
          choices: [
            'Le libéralisme défend un rôle limité de l’État ; le dirigisme donne à l’État un rôle actif',
            'Le libéralisme donne tout le pouvoir à l’État ; le dirigisme défend la liberté du marché',
            'Les deux doctrines donnent le même rôle à l’État',
            'Le dirigisme supprime la monnaie',
          ],
          correctIndex: 0,
          explanation:
            'Le libéralisme défend la liberté du marché et un rôle limité de l’État ; le dirigisme donne à l’État un rôle actif d’orientation et de réglementation.',
        },
      ],
    },
    {
      chapterId: 'institutions',
      questions: [
        {
          id: 'eco-04',
          prompt: 'Qu’est-ce que la Constitution dans un État ?',
          choices: [
            'Une loi ordinaire votée par le Parlement',
            'La norme suprême de l’État, qui organise les pouvoirs publics et garantit les droits et libertés',
            'Un simple règlement administratif',
            'Un traité international uniquement',
          ],
          correctIndex: 1,
          explanation:
            'La Constitution est la norme suprême : elle organise les pouvoirs publics, fixe leurs compétences et garantit les droits et libertés. Les autres règles doivent lui être conformes.',
        },
        {
          id: 'eco-05',
          prompt: 'Quel est le rôle général du Parlement ?',
          choices: [
            'Il exécute le budget de l’État',
            'Il juge les litiges administratifs',
            'Il discute et vote les lois et contrôle l’action du Gouvernement',
            'Il nomme les maires',
          ],
          correctIndex: 2,
          explanation: 'Le Parlement exerce le pouvoir législatif : il discute et vote les lois et contrôle l’action du Gouvernement.',
        },
        {
          id: 'eco-06',
          prompt: 'Quelle institution contrôle la conformité des actes à la Constitution à Madagascar ?',
          choices: ['La Haute Cour Constitutionnelle', 'Le Conseil d’État', 'La Cour de cassation', 'Le Sénat'],
          correctIndex: 0,
          explanation: 'La Haute Cour Constitutionnelle contrôle la conformité des actes à la Constitution ; elle est citée par l’annexe A.',
        },
      ],
    },
    {
      chapterId: 'organisation-administrative',
      questions: [
        {
          id: 'eco-07',
          prompt: 'Quelle est la différence entre déconcentration et décentralisation ?',
          choices: [
            'La déconcentration transfère des compétences à des collectivités distinctes de l’État ; la décentralisation confie des pouvoirs à des agents de l’État',
            'La déconcentration confie des pouvoirs à des agents de l’État placés localement ; la décentralisation transfère des compétences à des collectivités territoriales distinctes de l’État',
            'Les deux expressions désignent exactement la même chose',
            'La décentralisation supprime les communes',
          ],
          correctIndex: 1,
          explanation:
            'La déconcentration confie des pouvoirs à des agents de l’État placés localement. La décentralisation transfère des compétences à des collectivités territoriales distinctes de l’État.',
        },
        {
          id: 'eco-08',
          prompt: 'Quelle juridiction connaît en principe des litiges entre un administré et l’administration ?',
          choices: ['La juridiction civile', 'La juridiction pénale', 'La juridiction administrative', 'La juridiction commerciale'],
          correctIndex: 2,
          explanation: 'Les litiges entre un administré et l’administration relèvent en principe de la juridiction administrative.',
        },
      ],
    },
    {
      chapterId: 'finances-publiques-fiscalite',
      questions: [
        {
          id: 'eco-09',
          prompt: 'Quel est le caractère de l’impôt ?',
          choices: [
            'Un prélèvement obligatoire, sans contrepartie directe, destiné à l’intérêt général',
            'Une cotisation facultative pour un service rendu',
            'Une amende prononcée par un juge',
            'Un prêt remboursable de l’État',
          ],
          correctIndex: 0,
          explanation: 'L’impôt est un prélèvement obligatoire, sans contrepartie directe, destiné à financer l’intérêt général.',
        },
        {
          id: 'eco-10',
          prompt: 'Qu’est-ce que l’assiette d’un impôt ?',
          choices: [
            'Le taux appliqué à l’impôt',
            'La matière imposable sur laquelle l’impôt est calculé',
            'Le montant total des recettes publiques',
            'Le service public financé par l’impôt',
          ],
          correctIndex: 1,
          explanation: 'L’assiette est la matière imposable (revenu, dépense, patrimoine, etc.) sur laquelle l’impôt est calculé ; le taux sert ensuite à calculer le montant.',
        },
        {
          id: 'eco-11',
          prompt: 'Quelle est la différence entre impôt proportionnel et impôt progressif ?',
          choices: [
            'Le proportionnel applique un taux constant ; le progressif applique un taux qui augmente avec l’assiette',
            'Le proportionnel applique un taux qui augmente ; le progressif applique un taux constant',
            'Les deux appliquent le même taux à toutes les assiettes',
            'Le progressif ne s’applique qu’aux dépenses de consommation',
          ],
          correctIndex: 0,
          explanation: 'L’impôt proportionnel applique un taux constant ; l’impôt progressif applique un taux qui augmente avec l’assiette.',
        },
        {
          id: 'eco-12',
          prompt: 'Un impôt indirect frappe en général :',
          choices: ['Le revenu', 'Le patrimoine', 'La dépense ou la consommation', 'Le capital social des sociétés'],
          correctIndex: 2,
          explanation: 'La fiscalité indirecte frappe la dépense ou la consommation ; la fiscalité directe frappe le revenu ou le patrimoine.',
        },
      ],
    },
  ]),

  ...subjectQuestions('geographie', [
    {
      chapterId: 'economie-malgache',
      questions: [
        {
          id: 'geo-01',
          prompt: 'Quels grands ensembles naturels la répartition annuelle de 3ème (RAPS 2024-2025) retient-elle ?',
          choices: [
            'L’Est, le Sud, le Centre et l’Ouest',
            'Le Nord, l’Ouest, l’Est et le Sud',
            'Le Nord, le Sud, l’Est et le Centre',
            'Les hautes terres, les côtes et les îles',
          ],
          correctIndex: 1,
          explanation: 'La RAPS 3ème 2024-2025 retient quatre grands ensembles naturels : le Nord, l’Ouest, l’Est et le Sud.',
          basis: 'officiel',
        },
        {
          id: 'geo-02',
          prompt: 'Que mesure la densité de population ?',
          choices: [
            'Le nombre d’habitants par unité de surface',
            'Le nombre de naissances par an',
            'La part de la population urbaine',
            'La durée moyenne de vie',
          ],
          correctIndex: 0,
          explanation: 'La densité de population est le nombre d’habitants par unité de surface.',
        },
        {
          id: 'geo-03',
          prompt: 'Quelles formes de dépendance économique le programme cite-t-il ?',
          choices: [
            'Financière, technologique et commerciale',
            'Militaire, culturelle et religieuse',
            'Administrative, juridique et politique',
            'Climatique, volcanique et cyclonique',
          ],
          correctIndex: 0,
          explanation: 'Le programme cite la dépendance financière (aides et dettes), technologique et commerciale.',
          basis: 'officiel',
        },
      ],
    },
    {
      chapterId: 'activites-agricoles',
      questions: [
        {
          id: 'geo-04',
          prompt: 'Quels modes de culture le programme de 3ème retient-il ?',
          choices: [
            'L’agriculture sur brûlis, la riziculture irriguée et les cultures sur tanety',
            'La culture sous serre, l’hydroponie et la riziculture irriguée',
            'L’agriculture mécanisée, l’élevage intensif et la pêche industrielle',
            'La monoculture d’exportation et la culture sur brûlis uniquement',
          ],
          correctIndex: 0,
          explanation: 'Le programme étudie notamment l’agriculture sur brûlis, la riziculture irriguée et les cultures sur tanety (terres non irriguées).',
        },
        {
          id: 'geo-05',
          prompt: 'Quels sont les deux grands types d’élevage étudiés ?',
          choices: ['L’élevage traditionnel et l’élevage moderne', 'L’élevage urbain et l’élevage rural', 'L’élevage laitier et l’élevage de rente', 'L’élevage sédentaire et l’élevage nomade'],
          correctIndex: 0,
          explanation: 'Le programme distingue l’élevage traditionnel et l’élevage moderne.',
        },
        {
          id: 'geo-06',
          prompt: 'Quels problèmes de la forêt la RAPS 3ème cite-t-elle ?',
          choices: [
            'Le reboisement intensif et la conservation',
            'Le défrichement, les coupes abusives, le charbonnage et l’insuffisance du reboisement',
            'La plantation de riz irrigué',
            'L’excès d’engrais chimiques',
          ],
          correctIndex: 1,
          explanation: 'La forêt subit le défrichement, les coupes abusives et le charbonnage ; le reboisement est insuffisant.',
        },
      ],
    },
    {
      chapterId: 'activites-industrielles',
      questions: [
        {
          id: 'geo-07',
          prompt: 'Quels types d’industries le programme de 3ème cite-t-il ?',
          choices: [
            'Agroalimentaire, extractive, textile, mécanique et chimique',
            'L’agriculture, l’élevage et la pêche',
            'Le tourisme, le commerce et la banque',
            'Les transports, la télécommunication et l’énergie',
          ],
          correctIndex: 0,
          explanation: 'Le programme cite l’industrie agroalimentaire, extractive, textile, mécanique et chimique.',
        },
        {
          id: 'geo-08',
          prompt: 'Quels facteurs expliquent l’implantation des industries ?',
          choices: [
            'La seule proximité de la mer',
            'Les matières premières, l’énergie, la main-d’œuvre, les transports, les marchés et les capitaux',
            'Uniquement le climat et la pluviométrie',
            'La densité administrative',
          ],
          correctIndex: 1,
          explanation: 'La répartition spatiale dépend de facteurs d’implantation : ressources, énergie, main-d’œuvre, transports, marchés et capitaux.',
        },
      ],
    },
    {
      chapterId: 'transports-commerce-tourisme',
      questions: [
        {
          id: 'geo-09',
          prompt: 'Comment calcule-t-on la balance commerciale ?',
          choices: ['Importations − exportations', 'Exportations − importations', 'Exportations + importations', 'Produit intérieur brut − dette'],
          correctIndex: 1,
          explanation: 'La balance commerciale est la différence entre les exportations et les importations : exportations − importations.',
        },
        {
          id: 'geo-10',
          prompt: 'Quand la balance commerciale est-elle déficitaire ?',
          choices: [
            'Quand les exportations dépassent les importations',
            'Quand les importations dépassent les exportations',
            'Quand les exportations sont nulles',
            'Quand la balance est égale à zéro',
          ],
          correctIndex: 1,
          explanation: 'La balance commerciale est déficitaire lorsque les importations dépassent les exportations.',
        },
        {
          id: 'geo-11',
          prompt: 'Quels aspects du tourisme le programme demande-t-il d’étudier ?',
          choices: [
            'Uniquement les recettes touristiques',
            'Les ressources touristiques, l’évolution du flux des touristes, les avantages et les inconvénients',
            'Les transports maritimes seulement',
            'La balance commerciale seulement',
          ],
          correctIndex: 1,
          explanation: 'Le programme étudie les ressources touristiques, l’évolution du flux des touristes, les avantages et les inconvénients du tourisme.',
        },
      ],
    },
  ]),

  ...subjectQuestions('mathematiques', [
    {
      chapterId: 'nombres-reels-polynomes',
      questions: [
        {
          id: 'math-01',
          prompt: 'Pour un nombre réel a, que vaut √(a²) ?',
          choices: ['a', '|a|', 'a²', '−a'],
          correctIndex: 1,
          explanation: '√(a²) = |a|, la valeur absolue de a : si a est négatif, la racine carrée est positive.',
        },
        {
          id: 'math-02',
          prompt: 'Que vaut a⁵ × a³ ?',
          choices: ['a⁸', 'a¹⁵', 'a²', '2a⁸'],
          correctIndex: 0,
          explanation: 'On additionne les exposants : a⁵ × a³ = a⁵⁺³ = a⁸.',
        },
        {
          id: 'math-03',
          prompt: 'Développe (x + 2)(x − 3).',
          choices: ['x² − x − 6', 'x² + x − 6', 'x² − 5x − 6', 'x² − 6'],
          correctIndex: 0,
          explanation: '(x + 2)(x − 3) = x² − 3x + 2x − 6 = x² − x − 6.',
        },
        {
          id: 'math-04',
          prompt: 'Pour quelles valeurs de x la fraction (x² − 9)/(x − 3) est-elle définie, et que vaut-elle après simplification ?',
          choices: [
            'Définie pour tout x et égale à x + 3',
            'Définie pour x ≠ 3 et égale à x + 3',
            'Définie pour x ≠ −3 et égale à x − 3',
            'Définie pour x ≠ 0 et égale à x² − 9',
          ],
          correctIndex: 1,
          explanation: 'Le dénominateur doit être non nul : x ≠ 3. Comme x² − 9 = (x − 3)(x + 3), la fraction vaut x + 3 pour x ≠ 3.',
        },
      ],
    },
    {
      chapterId: 'equations-applications',
      questions: [
        {
          id: 'math-05',
          prompt: 'Résous l’équation 3x + 5 = 20.',
          choices: ['x = 3', 'x = 5', 'x = 15', 'x = 25'],
          correctIndex: 1,
          explanation: '3x = 20 − 5 = 15, donc x = 15 ÷ 3 = 5. Vérification : 3 × 5 + 5 = 20.',
        },
        {
          id: 'math-06',
          prompt: 'Quelles sont les solutions de (x − 2)(x + 3) = 0 ?',
          choices: ['x = 2 ou x = −3', 'x = −2 ou x = 3', 'x = 2 seulement', 'x = 6'],
          correctIndex: 0,
          explanation: 'Un produit est nul si l’un de ses facteurs est nul : x − 2 = 0 ou x + 3 = 0, donc x = 2 ou x = −3.',
        },
        {
          id: 'math-07',
          prompt: 'Quel est l’ensemble des solutions de l’inéquation 2x − 3 < 7 ?',
          choices: ['x < 2', 'x < 5', 'x > 5', 'x < 10'],
          correctIndex: 1,
          explanation: '2x < 7 + 3 = 10, donc x < 5. L’ensemble des solutions est ]−∞ ; 5[.',
        },
        {
          id: 'math-08',
          prompt: 'Qu’est-ce qui distingue une application affine d’une application linéaire ?',
          choices: [
            'Une application linéaire s’écrit f(x) = ax + b avec b ≠ 0',
            'Une application affine s’écrit f(x) = ax + b ; elle est linéaire quand b = 0',
            'Toute application affine est linéaire',
            'Une application linéaire est toujours constante',
          ],
          correctIndex: 1,
          explanation: 'L’application affine s’écrit f(x) = ax + b ; l’application linéaire est le cas particulier b = 0, f(x) = ax.',
        },
      ],
    },
    {
      chapterId: 'geometrie',
      questions: [
        {
          id: 'math-09',
          prompt: 'Quel énoncé correspond au théorème de Thalès dans un triangle ?',
          choices: [
            'Une droite parallèle à un côté d’un triangle coupe les deux autres côtés en segments proportionnels',
            'Dans tout triangle, les trois côtés sont égaux',
            'Une droite perpendiculaire à un côté coupe les autres côtés en segments égaux',
            'Le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés',
          ],
          correctIndex: 0,
          explanation: 'Si une droite est parallèle à un côté d’un triangle, elle coupe les deux autres côtés en segments proportionnels (dans ABC, AM/AB = AN/AC = MN/BC).',
        },
        {
          id: 'math-10',
          prompt: 'Que vaut sin² Â + cos² Â pour un angle aigu Â ?',
          choices: ['0', '1', 'tan Â', '2'],
          correctIndex: 1,
          explanation: 'Identité trigonométrique fondamentale : sin² Â + cos² Â = 1, et tan Â = sin Â / cos Â.',
        },
        {
          id: 'math-11',
          prompt: 'Que vaut un angle inscrit qui intercepte un demi-cercle ?',
          choices: ['30°', '45°', '60°', '90°'],
          correctIndex: 3,
          explanation: 'Un angle inscrit qui intercepte un demi-cercle mesure 90° : c’est un angle droit.',
        },
        {
          id: 'math-12',
          prompt: 'Deux vecteurs u(x ; y) et v(x′ ; y′) sont orthogonaux lorsque :',
          choices: ['x x′ + y y′ = 0', 'x y′ − y x′ = 0', 'x + x′ = 0 et y + y′ = 0', 'x x′ − y y′ = 1'],
          correctIndex: 0,
          explanation: 'Le critère d’orthogonalité est x x′ + y y′ = 0 ; le critère x y′ − y x′ = 0 est celui de la colinéarité.',
        },
        {
          id: 'math-13',
          prompt: 'Deux droites d’équations y = a x + b et y = a′ x + b′ sont orthogonales lorsque :',
          choices: ['a = a′', 'a × a′ = −1', 'a + a′ = 0', 'b = b′'],
          correctIndex: 1,
          explanation: 'Deux droites sont parallèles si a = a′ et orthogonales si le produit de leurs coefficients directeurs vaut −1 : a × a′ = −1.',
        },
      ],
    },
    {
      chapterId: 'statistiques-espace',
      questions: [
        {
          id: 'math-14',
          prompt: 'Quel est le volume d’une pyramide à base carrée de côté 4 cm et de hauteur 6 cm ?',
          choices: ['24 cm³', '32 cm³', '48 cm³', '96 cm³'],
          correctIndex: 1,
          explanation: 'B = 4 × 4 = 16 cm², donc V = B × h / 3 = 16 × 6 / 3 = 32 cm³.',
        },
        {
          id: 'math-15',
          prompt: 'Quelle figure obtient-on en coupant un cône par un plan parallèle à sa base ?',
          choices: ['Un triangle', 'Un disque réduit', 'Un rectangle', 'Un carré'],
          correctIndex: 1,
          explanation: 'La section par un plan parallèle à la base d’un cône est un disque réduit, figure réduite de la base.',
        },
        {
          id: 'math-16',
          prompt: 'Si les longueurs d’un solide sont multipliées par 3, que deviennent les aires et les volumes ?',
          choices: ['Aires × 3, volumes × 3', 'Aires × 9, volumes × 27', 'Aires × 6, volumes × 9', 'Aires × 27, volumes × 9'],
          correctIndex: 1,
          explanation: 'Si les longueurs sont multipliées par k = 3, les aires le sont par k² = 9 et les volumes par k³ = 27.',
        },
        {
          id: 'math-17',
          prompt: 'Qu’est-ce qu’un effectif cumulé ?',
          choices: [
            'L’effectif de la classe divisé par l’effectif total',
            'La somme des effectifs de la classe et des classes précédentes',
            'La différence entre le plus grand et le plus petit effectif',
            'Le nombre total de classes de la série',
          ],
          correctIndex: 1,
          explanation: 'L’effectif cumulé d’une classe est la somme des effectifs de cette classe et des classes précédentes. La fréquence, elle, est l’effectif divisé par l’effectif total.',
        },
      ],
    },
  ]),
]

export const QUESTIONS_BY_ID: Record<string, QuizQuestion> = Object.fromEntries(QUIZ_QUESTIONS.map((question) => [question.id, question]))

export function findQuestion(id: string | undefined): QuizQuestion | undefined {
  return id ? QUESTIONS_BY_ID[id] : undefined
}

/** Questions d’une matière, dans l’ordre des chapitres. */
export function questionsForSubject(subjectId: string): QuizQuestion[] {
  return QUIZ_QUESTIONS.filter((question) => question.subjectId === subjectId)
}

export function countQuestionsForSubject(subjectId: string): number {
  return questionsForSubject(subjectId).length
}

export function questionsForChapter(subjectId: string, chapterId: string): QuizQuestion[] {
  return QUIZ_QUESTIONS.filter((question) => question.subjectId === subjectId && question.chapterId === chapterId)
}

export const TOTAL_QUESTIONS = QUIZ_QUESTIONS.length
